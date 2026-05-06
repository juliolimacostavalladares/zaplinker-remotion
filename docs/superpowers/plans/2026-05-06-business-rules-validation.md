# Business Rules Validation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement double defensive validation (frontend + backend) for business rules to prevent unauthorized actions and improve UX.

**Architecture:** Two-layer validation where frontend validates proactively before user actions (better UX) and backend always validates authoritatively (security). Both use same business rules but serve different purposes.

**Tech Stack:** React, TypeScript, Zustand, Express, Prisma, Zod

---

## File Structure

**Backend (New):**
- `zaplinker-api/src/middleware/featureAccess.ts` - Feature flag validation middleware

**Backend (Modified):**
- `zaplinker-api/src/routes/ai.ts` - Add feature access check
- `zaplinker-api/src/index.ts` - Add feature validation to link update route

**Frontend (Modified):**
- `zaplinker/pages/CreateLinkPage.tsx` - Add max_links validation before form
- `zaplinker/stores/linkStore.ts` - Add link count getter

**Frontend (Verified):**
- `zaplinker/components/LinkBuilder.tsx` - Verify max_attendants validation exists
- `zaplinker/hooks/usePlanLimits.ts` - Verify limits hook works correctly

---

### Task 1: Create Feature Access Middleware (Backend)

**Files:**
- Create: `zaplinker-api/src/middleware/featureAccess.ts`
- Test: Manual testing via API calls

- [ ] **Step 1: Write feature access middleware**

```typescript
import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { prisma } from '../lib/prisma';

type FeatureName = 'ai_gemini' | 'qr_code' | 'analytics' | 'custom_domain';

export const checkFeatureAccess = (feature: FeatureName) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user!.id },
        include: {
          subscriptionPlan: {
            select: { features: true, name: true }
          }
        }
      });

      if (!user) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
      }

      const features = user.subscriptionPlan?.features as any;
      const hasFeature = features?.[feature] === true;

      if (!hasFeature) {
        return res.status(403).json({
          error: 'Recurso não disponível no seu plano',
          code: 'FEATURE_UNAVAILABLE',
          details: {
            feature,
            plan: user.subscriptionPlan?.name || 'free'
          }
        });
      }

      next();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
};
```

- [ ] **Step 2: Commit feature access middleware**

```bash
cd zaplinker-api
git add src/middleware/featureAccess.ts
git commit -m "feat: add feature access validation middleware

Middleware para validar se usuário tem acesso a features pagas
(ai_gemini, qr_code, analytics, custom_domain) baseado no plano"
```

---

### Task 2: Add Feature Validation to AI Route (Backend)

**Files:**
- Modify: `zaplinker-api/src/routes/ai.ts:1-35`

- [ ] **Step 1: Import feature access middleware**

Add import at top of file:

```typescript
import { checkFeatureAccess } from '../middleware/featureAccess';
```

- [ ] **Step 2: Add middleware to generate-message route**

Replace line 14:

```typescript
router.post('/generate-message', authMiddleware, async (req: AuthRequest, res: Response) => {
```

With:

```typescript
router.post('/generate-message', authMiddleware, checkFeatureAccess('ai_gemini'), async (req: AuthRequest, res: Response) => {
```

- [ ] **Step 3: Test AI route blocks without feature**

```bash
# Start backend
cd zaplinker-api
npm run dev

# In another terminal, test with free plan user
curl -X POST http://localhost:3001/api/ai/generate-message \
  -H "Content-Type: application/json" \
  -b "cookies.txt" \
  -d '{"context": "test", "tone": "friendly"}'

# Expected: 403 with {"error": "Recurso não disponível no seu plano", "code": "FEATURE_UNAVAILABLE"}
```

- [ ] **Step 4: Commit AI route protection**

```bash
git add src/routes/ai.ts
git commit -m "feat: add feature access check to AI generation

Valida se usuário tem ai_gemini habilitado antes de gerar mensagem"
```

---

### Task 3: Add Link Count Getter to Store (Frontend)

**Files:**
- Modify: `zaplinker/stores/linkStore.ts:13-26`

- [ ] **Step 1: Add getLinkCount method to store**

Add method after `links` property (around line 30):

```typescript
interface LinkStore {
  links: LinkConfig[];
  loading: boolean;
  fetchLinks: () => Promise<void>;
  createLink: (linkData: CreateLinkData) => Promise<void>;
  deleteLink: (id: string) => Promise<void>;
  simulateClick: (link: LinkConfig) => void;
  getLinkCount: () => number;  // NEW
}

export const useLinkStore = create<LinkStore>((set, get) => ({
  links: [],
  loading: false,

  getLinkCount: () => get().links.length,  // NEW

  fetchLinks: async () => {
    // ... existing code
  },
```

- [ ] **Step 2: Commit link count getter**

```bash
cd zaplinker
git add stores/linkStore.ts
git commit -m "feat: add getLinkCount method to link store

Método auxiliar para obter contagem de links criados"
```

---

### Task 4: Add Max Links Validation to Create Page (Frontend)

**Files:**
- Modify: `zaplinker/pages/CreateLinkPage.tsx:1-30`

- [ ] **Step 1: Import usePlanLimits hook**

Add import at top:

```typescript
import { usePlanLimits } from '../hooks/usePlanLimits';
```

- [ ] **Step 2: Add validation before creating link**

Replace the `handleSaveLink` function (lines 12-19):

```typescript
const CreateLinkPage: React.FC = () => {
  const navigate = useNavigate();
  const { createLink, getLinkCount } = useLinkStore();
  const { limits } = usePlanLimits();

  const handleSaveLink = async (linkData: any) => {
    try {
      // Validate max_links before attempting creation
      const currentCount = getLinkCount();
      const maxLinks = limits?.max_links || 3;
      
      if (currentCount >= maxLinks) {
        handleApiError(
          { 
            response: { 
              data: { 
                error: `Limite de links atingido. Seu plano permite até ${maxLinks} link(s). Faça upgrade para criar mais.` 
              } 
            } 
          },
          'Limite atingido'
        );
        return;
      }

      await createLink(linkData);
      navigate('/links');
    } catch (error: any) {
      handleApiError(error, 'Erro ao criar link');
    }
  };
```

- [ ] **Step 3: Test max links validation in browser**

```bash
# Start frontend
cd zaplinker
npm run dev

# Manual test:
# 1. Login with free plan user (max 3 links)
# 2. Create 3 links
# 3. Try to create 4th link
# Expected: Error toast "Limite de links atingido. Seu plano permite até 3 link(s)"
# 4. Verify no API call was made (check Network tab)
```

- [ ] **Step 4: Commit max links validation**

```bash
git add pages/CreateLinkPage.tsx
git commit -m "feat: add max_links validation before creating link

Valida limite de links no frontend antes de enviar ao backend,
melhorando UX ao mostrar erro imediatamente"
```

---

### Task 5: Verify Max Attendants Validation (Frontend)

**Files:**
- Read: `zaplinker/components/LinkBuilder.tsx:65-71`

- [ ] **Step 1: Verify addAgent validation exists**

Read lines 65-71 and confirm this code exists:

```typescript
const addAgent = () => {
  if (limits && agents.length >= limits.max_attendants) {
    showToast.error(`Seu plano permite no máximo ${limits.max_attendants} atendente(s). Faça upgrade para adicionar mais.`);
    return;
  }
  setAgents([...agents, { id: Date.now().toString(), name: '', phone: '' }]);
};
```

- [ ] **Step 2: Test max attendants validation in browser**

```bash
# Manual test:
# 1. Login with free plan user (max 1 attendant)
# 2. Go to create link page
# 3. Try to add 2nd attendant
# Expected: Error toast "Seu plano permite no máximo 1 atendente(s)"
# 4. Verify button doesn't add agent
```

- [ ] **Step 3: Document verification**

No code changes needed. Validation already exists and works correctly.

---

### Task 6: Verify AI Feature Flag Check (Frontend)

**Files:**
- Read: `zaplinker/components/LinkBuilder.tsx:220-259`

- [ ] **Step 1: Verify AI UI gating exists**

Read lines 220-259 and confirm this code exists:

```typescript
{limits?.ai_gemini ? (
  <div className="bg-dark-900/50 p-6 rounded-3xl border border-white/5">
    {/* AI generator UI */}
  </div>
) : (
  <div className="bg-dark-900/50 p-6 rounded-3xl border border-white/5 opacity-50">
    <div className="flex items-center gap-2 mb-4">
      <Lock className="w-5 h-5 text-gray-500" />
      <h3 className="font-bold text-gray-500">Gerar com IA</h3>
    </div>
    <p className="text-sm text-gray-500 mb-3">Recurso disponível apenas no plano Pro</p>
    {/* Locked UI */}
  </div>
)}
```

- [ ] **Step 2: Test AI feature flag in browser**

```bash
# Manual test:
# 1. Login with free plan user (ai_gemini = false)
# 2. Go to create link page
# 3. Verify AI generator shows locked state
# 4. Login with pro plan user (ai_gemini = true)
# 5. Verify AI generator is enabled
```

- [ ] **Step 3: Document verification**

No code changes needed. Feature flag check already exists and works correctly.

---

### Task 7: Integration Testing

**Files:**
- Test: Manual integration testing across frontend and backend

- [ ] **Step 1: Test max_links double validation**

```bash
# Test frontend blocks:
# 1. Login with free plan (max 3 links)
# 2. Create 3 links via UI
# 3. Try to create 4th link
# Expected: Frontend shows error, no API call

# Test backend blocks (bypass frontend):
curl -X POST http://localhost:3001/api/links \
  -H "Content-Type: application/json" \
  -H "x-csrf-token: <token>" \
  -b "cookies.txt" \
  -d '{"name": "Test", "slug": "test", "type": "direct", "agents": [{"name": "A", "phone": "5511999999999"}]}'

# Expected: 403 with {"error": "Limite de links atingido", "current": 3, "limit": 3}
```

- [ ] **Step 2: Test max_attendants double validation**

```bash
# Test frontend blocks:
# 1. Login with free plan (max 1 attendant)
# 2. Go to create link page
# 3. Try to add 2nd attendant
# Expected: Frontend shows error, button doesn't work

# Test backend blocks (bypass frontend):
curl -X POST http://localhost:3001/api/links \
  -H "Content-Type: application/json" \
  -H "x-csrf-token: <token>" \
  -b "cookies.txt" \
  -d '{"name": "Test", "slug": "test2", "type": "direct", "agents": [{"name": "A", "phone": "5511999999999"}, {"name": "B", "phone": "5511888888888"}]}'

# Expected: 403 with {"error": "Limite de atendentes atingido. Seu plano permite até 1 atendente(s)", "current": 2, "limit": 1}
```

- [ ] **Step 3: Test AI feature double validation**

```bash
# Test frontend blocks:
# 1. Login with free plan (ai_gemini = false)
# 2. Go to create link page
# 3. Verify AI generator is locked
# Expected: UI shows locked state

# Test backend blocks (bypass frontend):
curl -X POST http://localhost:3001/api/ai/generate-message \
  -H "Content-Type: application/json" \
  -H "x-csrf-token: <token>" \
  -b "cookies.txt" \
  -d '{"context": "test", "tone": "friendly"}'

# Expected: 403 with {"error": "Recurso não disponível no seu plano", "code": "FEATURE_UNAVAILABLE", "details": {"feature": "ai_gemini", "plan": "free"}}
```

- [ ] **Step 4: Test with Pro plan**

```bash
# 1. Upgrade user to Pro plan in database or via Stripe
# 2. Verify all limits increased (max_links unlimited, max_attendants unlimited, ai_gemini true)
# 3. Test creating multiple links works
# 4. Test adding multiple attendants works
# 5. Test AI generation works
```

- [ ] **Step 5: Document test results**

Create test report documenting:
- All validation points tested
- Frontend and backend both block correctly
- Error messages are clear and actionable
- No security bypasses found

---

### Task 8: Final Commit and Documentation

**Files:**
- Modify: `docs/superpowers/specs/2026-05-06-business-rules-validation-design.md`

- [ ] **Step 1: Update spec status to implemented**

Change line 4 from:

```markdown
**Status:** Draft
```

To:

```markdown
**Status:** Implemented
```

- [ ] **Step 2: Create final commit**

```bash
cd /Users/macbookpro/Documents/zap
git add -A
git commit -m "feat: implement double defensive validation for business rules

Implementa validação em duas camadas (frontend + backend) para:
- Limite de links (max_links)
- Limite de atendentes (max_attendants)
- Features pagas (ai_gemini)

Frontend valida preventivamente para melhor UX.
Backend valida autoritativamente para segurança.

Closes validation gaps identified in security audit."
```

- [ ] **Step 3: Verify all changes committed**

```bash
git status
# Expected: nothing to commit, working tree clean

git log --oneline -8
# Expected: See all 8 commits from this plan
```

---

## Implementation Complete

All validation rules now enforced in both frontend and backend:
- ✅ Max links validated before creation
- ✅ Max attendants validated before adding
- ✅ AI feature gated by plan
- ✅ Backend always validates regardless of frontend
- ✅ Clear error messages guide users to upgrade
