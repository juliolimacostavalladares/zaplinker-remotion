/**
 * ZapLinker Promo — Design Tokens & Scene Timing
 * 60-second commercial @ 30fps = 1800 frames
 */

// ─── Brand Palette ──────────────────────────────────────────────
export const COLORS = {
  /** WhatsApp neon green */
  neonGreen: '#00E676',
  neonGreenDim: 'rgba(0, 230, 118, 0.3)',
  neonGreenGlow: 'rgba(0, 230, 118, 0.6)',
  /** ZapLinker purple accent */
  purple: '#7C3AED',
  purpleDim: 'rgba(124, 58, 237, 0.3)',
  purpleGlow: 'rgba(124, 58, 237, 0.6)',
  /** Blue accent -> changed to brand-400 */
  blue: '#25D366',
  blueGlow: 'rgba(37, 211, 102, 0.5)',
  /** Backgrounds */
  bgDeep: '#0b141a', // dark-950
  bgDark: '#111b21', // dark-900
  bgCard: '#202c33', // dark-800
  bgCardBorder: '#2a3942', // dark-700
  /** Neutrals */
  white: '#FFFFFF',
  whiteDim: 'rgba(255,255,255,0.7)',
  whiteUltraDim: 'rgba(255,255,255,0.3)',
  /** Danger */
  red: '#EF4444',
  redGlow: 'rgba(239, 68, 68, 0.4)',
} as const;

// ─── Scene Timing (frames @ 30fps) ─────────────────────────────
// Total: 1800 frames (60 seconds)
export const FPS = 30;
export const TOTAL_DURATION = 1800;

export interface SceneTiming {
  start: number;
  end: number;
  /** Duration in frames */
  duration: number;
}

// ─── Typography ─────────────────────────────────────────────────
export const FONT = {
  heading: 'Plus Jakarta Sans, sans-serif',
  body: 'Inter, system-ui, sans-serif',
} as const;

/**
 * Scene map: 10 scenes with 30-frame overlap for seamless transitions
 */
export const SCENES: Record<string, SceneTiming> = {
  /** Cena 1: O Gancho do Tráfego Pago (0-5s) */
  trafficHook: { start: 0, end: 150, duration: 150 },
  /** Cena 2: A Dor do Gargalo (5-10s) */
  bottleneckPain: { start: 120, end: 300, duration: 180 },
  /** Cena 3: Apresentação ZapLinker (10-15s) */
  brandReveal: { start: 270, end: 450, duration: 180 },
  /** Cena 4: Onboarding Exponencial (15-20s) */
  onboarding: { start: 420, end: 600, duration: 180 },
  /** Cena 5: Distribuição Round-Robin (20-28s) */
  roundRobin: { start: 570, end: 840, duration: 270 },
  /** Cena 6: IA Gemini (28-35s) */
  aiGemini: { start: 810, end: 1050, duration: 240 },
  /** Cena 7: Link-in-Bio (35-42s) */
  linkInBio: { start: 1020, end: 1260, duration: 240 },
  /** Cena 8: Analytics (42-48s) */
  analytics: { start: 1230, end: 1440, duration: 210 },
  /** Cena 9: Vender Dormindo (48-54s) */
  sellingSleeping: { start: 1410, end: 1620, duration: 210 },
  /** Cena 10: CTA Final (54-60s) */
  cta: { start: 1590, end: 1800, duration: 210 },
} as const;



// ─── Easing Presets (Bezier values) ─────────────────────────────
export const EASING = {
  /** Snappy ease-out for "pop" animations */
  snappy: [0.22, 1, 0.36, 1] as [number, number, number, number],
  /** Smooth organic ease */
  organic: [0.4, 0, 0.2, 1] as [number, number, number, number],
  /** Decelerate for incoming elements */
  decel: [0, 0, 0.2, 1] as [number, number, number, number],
  /** Accelerate for leaving elements */
  accel: [0.4, 0, 1, 1] as [number, number, number, number],
} as const;

// ─── 3D Camera Rig Defaults ─────────────────────────────────────
export const CAMERA = {
  perspective: 2000,
  defaultRotateX: 2,
  defaultRotateY: -3,
} as const;
