# Business Rules Validation - Design Specification

**Date:** 2026-05-06  
**Status:** Implemented  
**Author:** System Design

## Problem Statement

The application has inconsistent business rule validation between frontend and backend, creating security vulnerabilities and poor user experience:

1. **Max Links Limit:** Frontend doesn't validate before attempting creation, only backend blocks
2. **Paid Features (AI Gemini):** Frontend blocks UI but backend doesn't validate plan permissions
3. **Max Attendants:** Both validate but may become inconsistent if limits change
4. **Feature Flags:** No backend validation for qr_code, analytics, custom_domain features

This allows users to bypass frontend restrictions and attempt unauthorized actions, or waste time filling forms only to be blocked at submission.

## Solution Overview

Implement **Validação Dupla Defensiva** (Double Defensive Validation):
- Frontend validates proactively before allowing actions
- Backend always validates authoritatively regardless of frontend
- Both layers use the same business rules but serve different purposes

## Architecture

### Frontend Layer (Preventive)

**Purpose:** Improve UX by preventing impossible actions before user invests time

**Components:**
- `usePlanLimits` hook - fetches and caches user's plan limits
- `CreateLinkPage` - validates max_links before allowing form submission
- `LinkBuilder` - validates max_attendants before adding agents
- Feature-gated components - check feature flags before rendering paid features

**Validation Points:**
1. Before opening create link form - check if user can create more links
2. Before adding attendant - check if limit allows more agents
3. Before showing AI generator - check ai_gemini feature flag
4. Before showing QR code/analytics - check respective feature flags

### Backend Layer (Authoritative)

**Purpose:** Security - ensure no unauthorized actions regardless of frontend state

**Components:**
- `checkPlanLimits` middleware - validates max_links on POST /api/links
- `checkAttendantLimits` middleware - validates max_attendants on link creation/update
- `checkFeatureAccess` middleware (NEW) - validates feature flags for AI, QR, analytics
- Route handlers - always validate before executing business logic

**Validation Points:**
1. POST /api/links - check max_links and max_attendants
2. PUT /api/links/:id - check max_attendants if agents updated
3. POST /api/ai/generate-message - check ai_gemini feature flag
4. GET /api/links/:id/qr-code (future) - check qr_code feature flag
5. GET /api/analytics/* (future) - check analytics feature flag

## Data Flow

```
User Action
    ↓
Frontend Validation (usePlanLimits)
    ↓ (if valid)
API Request
    ↓
Backend Middleware (checkPlanLimits, checkFeatureAccess)
    ↓ (if valid)
Business Logic Execution
    ↓
Response
```

If frontend validation fails: Show error toast, block action, no API call
If backend validation fails: Return 403 with structured error (current/limit/feature)

## Implementation Details

### Frontend Changes

**1. CreateLinkPage.tsx**
- Add validation before calling `createLink`
- Check `limits.max_links` against current link count
- Show error if limit reached, suggest upgrade
- Prevent form submission if at limit

**2. LinkBuilder.tsx**
- Already validates max_attendants in `addAgent` (line 66-69) ✓
- Keep existing validation, ensure it uses latest limits

**3. AI Feature Validation**
- Already checks `limits?.ai_gemini` before showing AI UI (line 220) ✓
- Keep existing check

**4. New: QR Code & Analytics Features**
- Add feature flag checks when these features are implemented
- Use same pattern as AI validation

### Backend Changes

**1. New Middleware: checkFeatureAccess**
Create `/zaplinker-api/src/middleware/featureAccess.ts`:
- Accept feature name as parameter ('ai_gemini', 'qr_code', 'analytics', 'custom_domain')
- Query user's plan features from database
- Return 403 if feature not enabled in plan
- Return structured error: `{ error: 'Feature not available', feature: 'ai_gemini', plan: 'free' }`

**2. Update AI Route**
File: `/zaplinker-api/src/routes/ai.ts`
- Add `checkFeatureAccess('ai_gemini')` middleware to POST /generate-message
- Validate before processing Gemini API call

**3. Update Link Creation**
File: `/zaplinker-api/src/index.ts` (POST /api/links)
- Already has `checkPlanLimits` middleware ✓
- Ensure it validates both max_links and max_attendants
- Current implementation at lines 116-121 is correct

**4. Update Link Update**
File: `/zaplinker-api/src/index.ts` (PUT /api/links/:id)
- Add `checkAttendantLimits` middleware if agents are being updated
- Validate new agent count doesn't exceed plan limit

### Error Response Format

All validation errors return consistent structure:

```json
{
  "error": "Human readable message",
  "code": "LIMIT_EXCEEDED" | "FEATURE_UNAVAILABLE",
  "details": {
    "current": 5,
    "limit": 3,
    "feature": "ai_gemini",
    "plan": "free"
  }
}
```

Frontend can use this to show specific upgrade prompts.

## Validation Rules

### Max Links
- **Free Plan:** 3 links
- **Pro Plan:** Unlimited (or high limit like 100)
- **Frontend:** Check before opening create form
- **Backend:** Check in `checkPlanLimits` middleware

### Max Attendants
- **Free Plan:** 1 attendant per link
- **Pro Plan:** Unlimited (or high limit like 50)
- **Frontend:** Check before adding agent in LinkBuilder
- **Backend:** Check in `checkAttendantLimits` and `checkPlanLimits`

### AI Gemini
- **Free Plan:** false
- **Pro Plan:** true
- **Frontend:** Hide AI generator UI if false
- **Backend:** Block API call if false

### QR Code
- **Free Plan:** false
- **Pro Plan:** true
- **Frontend:** Hide QR code button if false
- **Backend:** Block QR generation endpoint if false

### Analytics
- **Free Plan:** false
- **Pro Plan:** true
- **Frontend:** Hide analytics page/widgets if false
- **Backend:** Block analytics endpoints if false

### Custom Domain
- **Free Plan:** false
- **Pro Plan:** true
- **Frontend:** Hide custom domain settings if false
- **Backend:** Block custom domain configuration if false

## Edge Cases

### Race Condition: Limits Change During Form Fill
**Scenario:** User opens form with 2/3 links, another tab creates link, now 3/3, user submits form

**Solution:** Backend validation catches this, returns 403. Frontend shows error with current state. User must refresh to see updated limits.

### Subscription Downgrade Mid-Session
**Scenario:** User downgrades from Pro to Free while having 5 links (Free allows 3)

**Solution:** 
- Existing links remain (grandfather clause)
- Frontend prevents creating new links until under limit
- Backend blocks new link creation
- User must delete links to get under limit before creating new ones

### Feature Flag Caching
**Scenario:** User upgrades plan, but frontend still shows old limits

**Solution:**
- `usePlanLimits` hook has `refresh()` function
- Call `refresh()` after successful payment/upgrade
- Backend always uses fresh data from database

### Concurrent Requests
**Scenario:** User rapidly clicks "Add Attendant" multiple times

**Solution:**
- Frontend disables button during state update
- Backend validates final count, not incremental additions
- If final count exceeds limit, entire request fails

## Testing Strategy

### Frontend Tests
1. Verify max_links validation blocks create link action
2. Verify max_attendants validation blocks add agent action
3. Verify AI UI hidden when ai_gemini = false
4. Verify error toasts show correct messages
5. Verify limits refresh after upgrade

### Backend Tests
1. Verify checkPlanLimits blocks when at max_links
2. Verify checkAttendantLimits blocks when exceeding max_attendants
3. Verify checkFeatureAccess blocks AI call when ai_gemini = false
4. Verify error responses have correct structure
5. Verify validation works with different plan types

### Integration Tests
1. Create links until limit, verify frontend and backend both block
2. Add attendants until limit, verify both layers block
3. Attempt AI generation without feature, verify both layers block
4. Bypass frontend validation (direct API call), verify backend blocks

## Migration Plan

### Phase 1: Backend Hardening
1. Create `checkFeatureAccess` middleware
2. Add to AI route
3. Verify existing `checkPlanLimits` covers all cases
4. Add to future QR/analytics routes

### Phase 2: Frontend Validation
1. Add max_links check to CreateLinkPage
2. Verify max_attendants check in LinkBuilder
3. Add feature flag checks for future features
4. Test all validation paths

### Phase 3: Error Handling
1. Standardize error response format
2. Update frontend error handling to use structured errors
3. Add upgrade prompts in error messages

### Phase 4: Testing & Rollout
1. Run full test suite
2. Manual testing of all validation paths
3. Deploy backend first (fail-safe)
4. Deploy frontend second (UX improvement)

## Success Metrics

- Zero unauthorized actions reach business logic (backend blocks 100%)
- Reduced failed API calls due to frontend validation
- Improved user experience (errors shown before form submission)
- No security vulnerabilities from bypassing frontend

## Future Considerations

- Consider moving validation rules to shared config file
- Consider validation rule versioning if plans change frequently
- Consider real-time limit updates via WebSocket for multi-tab scenarios
- Consider soft limits (warnings) vs hard limits (blocks)
