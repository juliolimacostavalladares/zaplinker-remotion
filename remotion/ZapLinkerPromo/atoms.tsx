/**
 * ZapLinker Promo — Reusable Atomic Components
 * GlassCard, NeonText, Particles, FloatingElement, DeviceMockup, etc.
 */
import React, { useMemo } from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  spring,
  Sequence,
} from 'remotion';
import { COLORS, CAMERA, EASING, FONT } from './constants';

// ─── HELPERS ────────────────────────────────────────────────────

/** Converts a relative "local" frame inside a Sequence into a progress 0..1 */
export const useProgress = (duration: number, delay = 0) => {
  const frame = useCurrentFrame();
  return interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

/** Bezier easing wrapper */
export const bezier = (t: number, curve: readonly [number, number, number, number]) => {
  return interpolate(t, [0, 1], [0, 1], {
    easing: Easing.bezier(curve[0], curve[1], curve[2], curve[3]),
  });
};

/** Spring helper with config for premium "snappy" pop */
export const useSpring = (delay = 0, config?: { damping?: number; mass?: number; stiffness?: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {
      damping: config?.damping ?? 12,
      mass: config?.mass ?? 0.5,
      stiffness: config?.stiffness ?? 120,
    },
  });
};

/** Staggered spring array helper */
export const useStaggeredSprings = (count: number, delay = 0, stagger = 5, config?: any) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return Array.from({ length: count }).map((_, i) =>
    spring({
      frame: Math.max(0, frame - delay - i * stagger),
      fps,
      config: {
        damping: config?.damping ?? 14,
        mass: config?.mass ?? 0.6,
        stiffness: config?.stiffness ?? 100,
      },
    })
  );
};

// ─── NOISE GRAIN OVERLAY ────────────────────────────────────────

export const NoiseGrain: React.FC<{ opacity?: number }> = ({ opacity = 0.4 }) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: 'overlay',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }}
    />
  );
};

// ─── 3D CAMERA RIG ─────────────────────────────────────────────

interface CameraRigProps {
  children: React.ReactNode;
  rotateX?: number;
  rotateY?: number;
  translateZ?: number;
  translateX?: number;
  translateY?: number;
  perspective?: number;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  rotateX = 0,
  rotateY = 0,
  translateZ = 0,
  translateX = 0,
  translateY = 0,
  perspective = CAMERA.perspective,
}) => {
  return (
    <div
      style={{
        perspective,
        perspectiveOrigin: '50% 50%',
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <NoiseGrain opacity={0.03} />
      <div
        style={{
          transform: `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: 'preserve-3d',
          width: '100%',
          height: '100%',
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ─── AMBIENT BACKGROUND ────────────────────────────────────────

interface AmbientBgProps {
  color1?: string;
  color2?: string;
  opacity?: number;
}

export const AmbientBackground: React.FC<AmbientBgProps> = ({
  color1 = COLORS.neonGreen,
  color2 = COLORS.purple,
  opacity = 0.15,
}) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.02) * 0.05 + opacity;
  const drift = Math.sin(frame * 0.008) * 50;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Primary radial */}
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color1}, transparent 70%)`,
          opacity: pulse,
          filter: 'blur(120px)',
          top: '10%',
          left: `calc(20% + ${drift}px)`,
        }}
      />
      {/* Secondary radial */}
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color2}, transparent 70%)`,
          opacity: pulse * 0.8,
          filter: 'blur(100px)',
          bottom: '5%',
          right: `calc(15% + ${-drift}px)`,
        }}
      />
      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundSize: '40px 40px',
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
        }}
      />
    </div>
  );
};

// ─── GLASS CARD ─────────────────────────────────────────────────

interface GlassCardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  borderColor?: string;
  glowColor?: string;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  borderColor = COLORS.bgCardBorder,
  glowColor,
  className,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      className={className}
      style={{
        background: `linear-gradient(135deg, ${COLORS.bgCard}, rgba(255,255,255,0.02))`,
        border: `1px solid ${borderColor}`,
        borderRadius: 24,
        backdropFilter: 'blur(30px) saturate(120%)',
        WebkitBackdropFilter: 'blur(30px) saturate(120%)',
        boxShadow: glowColor
          ? `0 0 40px ${glowColor}, 0 12px 40px rgba(0,0,0,0.5), 0 8px 0px rgba(0,0,0,0.4)`
          : '0 12px 40px rgba(0,0,0,0.5), 0 8px 0px rgba(0,0,0,0.4)',
        overflow: 'visible',
        position: 'relative',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      {/* Premium glowing trace border */}
      <div
        style={{
          position: 'absolute',
          inset: -1,
          borderRadius: 24,
          padding: 1,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          pointerEvents: 'none',
          transform: 'translateZ(1px)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: -150,
            background: `conic-gradient(from ${frame * 1.5}deg, transparent 40%, ${glowColor || COLORS.neonGreenDim} 50%, transparent 60%)`,
            opacity: 0.4,
          }}
        />
      </div>
      <div style={{ position: 'relative', transformStyle: 'preserve-3d' }}>
        {children}
      </div>
    </div>
  );
};

// ─── MAGNETIC 3D CURSOR ──────────────────────────────────────────

interface MagneticCursorProps {
  x: number;
  y: number;
  translateZ?: number;
  color?: string;
}

export const MagneticCursor: React.FC<MagneticCursorProps> = ({
  x,
  y,
  translateZ = 80,
  color = COLORS.neonGreen,
}) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.1) * 0.1 + 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate3d(-50%, -50%, ${translateZ}px) scale(${pulse})`,
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
          fill={color}
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      {/* Cursor glow */}
      <div
        style={{
          position: 'absolute',
          inset: -10,
          background: color,
          borderRadius: '50%',
          filter: 'blur(15px)',
          opacity: 0.4,
          zIndex: -1,
        }}
      />
    </div>
  );
};

// ─── DYNAMIC BLUR (DOF) ──────────────────────────────────────────

interface DynamicBlurProps {
  children: React.ReactNode;
  blurAmount?: number;
  style?: React.CSSProperties;
}

export const DynamicBlur: React.FC<DynamicBlurProps> = ({
  children,
  blurAmount = 0,
  style,
}) => {
  return (
    <div
      style={{
        filter: `blur(${blurAmount}px)`,
        transition: 'filter 0.2s ease-out',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ─── NEON TEXT ───────────────────────────────────────────────────

interface NeonTextProps {
  text: string;
  color?: string;
  fontSize?: number;
  fontWeight?: number;
  glowIntensity?: number;
  style?: React.CSSProperties;
  letterSpacing?: number;
}

export const NeonText: React.FC<NeonTextProps> = ({
  text,
  color = COLORS.neonGreen,
  fontSize = 72,
  fontWeight = 800,
  glowIntensity = 1,
  style,
  letterSpacing = -2,
}) => {
  return (
    <div
      style={{
        fontFamily: FONT.heading,
        fontSize,
        fontWeight,
        color,
        letterSpacing,
        textShadow: `
          0 0 ${10 * glowIntensity}px ${color},
          0 0 ${30 * glowIntensity}px ${color}40,
          0 0 ${60 * glowIntensity}px ${color}20
        `,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

// ─── KINETIC TYPOGRAPHY ─────────────────────────────────────────

interface KineticTextProps {
  text: string;
  fontSize?: number;
  color?: string;
  delay?: number;
  /** Split and animate per-character */
  charAnim?: boolean;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  fontSize = 48,
  color = COLORS.white,
  delay = 0,
  charAnim = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (charAnim) {
    return (
      <div style={{ display: 'flex', gap: 2, fontFamily: FONT.heading }}>
        {text.split('').map((char, i) => {
          const s = spring({
            frame: Math.max(0, frame - delay - i * 2),
            fps,
            config: { damping: 14, mass: 0.5, stiffness: 120 },
          });
          return (
            <div key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize,
                  fontWeight: 700,
                  color,
                  transform: `translateY(${(1 - s) * 100}%)`,
                  letterSpacing: -1,
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  // Word-level masking animation for premium look
  const words = text.split(' ');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25em', fontFamily: FONT.heading, justifyContent: 'center' }}>
      {words.map((word, i) => {
        const s = spring({
          frame: Math.max(0, frame - delay - i * 3),
          fps,
          config: { damping: 14, mass: 0.5, stiffness: 100 },
        });

        return (
          <div key={i} style={{ overflow: 'hidden', paddingBottom: 4 }}>
            <div
              style={{
                fontSize,
                fontWeight: 700,
                color,
                transform: `translateY(${(1 - s) * 100}%)`,
                opacity: interpolate(s, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' }),
                letterSpacing: -1,
                lineHeight: 1,
              }}
            >
              {word}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── FLOATING ELEMENT ───────────────────────────────────────────

interface FloatingElementProps {
  children: React.ReactNode;
  amplitude?: number;
  speed?: number;
  phase?: number;
  style?: React.CSSProperties;
}

export const FloatingElement: React.FC<FloatingElementProps> = ({
  children,
  amplitude = 12,
  speed = 0.04,
  phase = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const y = Math.sin((frame + phase) * speed) * amplitude;
  const rotate = Math.sin((frame + phase) * speed * 0.7) * 1.5;

  return (
    <div
      style={{
        transform: `translateY(${y}px) rotate(${rotate}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ─── LIGHT ORB / LEAD PARTICLE ──────────────────────────────────

interface LeadOrbProps {
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  opacity?: number;
  delay?: number;
  /** Animate fall direction */
  fallDistance?: number;
}

export const LeadOrb: React.FC<LeadOrbProps> = ({
  x = 0,
  y = 0,
  size = 12,
  color = COLORS.neonGreen,
  opacity = 1,
  delay = 0,
  fallDistance = 0,
}) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);
  const fall = fallDistance
    ? interpolate(adjustedFrame, [0, 60], [0, fallDistance], {
        extrapolateRight: 'clamp',
        easing: Easing.in(Easing.quad),
      })
    : 0;
  const fadeOut = fallDistance
    ? interpolate(adjustedFrame, [40, 60], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y + fall,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color}, ${color}80 60%, transparent)`,
        boxShadow: `0 0 ${size}px ${color}80, 0 0 ${size * 2}px ${color}40`,
        opacity: opacity * fadeOut,
      }}
    />
  );
};

// ─── SMARTPHONE MOCKUP ──────────────────────────────────────────

interface SmartphoneMockupProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  borderColor?: string;
  style?: React.CSSProperties;
  glowColor?: string;
}

export const SmartphoneMockup: React.FC<SmartphoneMockupProps> = ({
  children,
  width = 280,
  height = 560,
  borderColor = '#1a1a2e',
  style,
  glowColor,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 40,
        border: `8px solid ${borderColor}`,
        background: COLORS.bgDeep,
        overflow: 'hidden',
        position: 'relative',
        boxShadow: glowColor
          ? `0 0 60px ${glowColor}, 0 10px 0px rgba(0,0,0,0.4)`
          : '0 10px 0px rgba(0,0,0,0.4)',
        ...style,
      }}
    >
      {/* Notch */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 100,
          height: 24,
          borderRadius: '0 0 16px 16px',
          background: borderColor,
          zIndex: 10,
        }}
      />
      {/* Content */}
      <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
};

// ─── NEON LINE CONNECTOR ────────────────────────────────────────

interface NeonLineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
  animProgress?: number;
}

export const NeonLine: React.FC<NeonLineProps> = ({
  x1,
  y1,
  x2,
  y2,
  color = COLORS.neonGreen,
  width = 2,
  animProgress = 1,
}) => {
  const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
  const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

  return (
    <div
      style={{
        position: 'absolute',
        left: x1,
        top: y1,
        width: length * animProgress,
        height: width,
        background: `linear-gradient(90deg, ${color}, ${color}00)`,
        boxShadow: `0 0 8px ${color}80`,
        transform: `rotate(${angle}deg)`,
        transformOrigin: '0 50%',
        borderRadius: width,
        overflow: 'hidden',
      }}
    />
  );
};

// ─── PULSE RING ─────────────────────────────────────────────────

interface PulseRingProps {
  size?: number;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export const PulseRing: React.FC<PulseRingProps> = ({
  size = 200,
  color = COLORS.neonGreen,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - delay);
  const scale = interpolate(t % 60, [0, 60], [0.5, 2], {
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(t % 60, [0, 60], [0.6, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '50%',
        border: `2px solid ${color}`,
        transform: `scale(${scale})`,
        opacity,
        boxShadow: `0 0 20px ${color}40`,
        ...style,
      }}
    />
  );
};

// ─── COUNTER ANIMATION ──────────────────────────────────────────

interface DynamicCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
  fontSize?: number;
  color?: string;
}

export const DynamicCounter: React.FC<DynamicCounterProps> = ({
  target,
  prefix = '',
  suffix = '',
  duration = 90,
  delay = 0,
  fontSize = 64,
  color = COLORS.neonGreen,
}) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - delay);
  const value = Math.floor(
    interpolate(t, [0, duration], [0, target], {
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    })
  );

  return (
    <div
      style={{
        fontFamily: FONT.heading,
        fontSize,
        fontWeight: 900,
        color,
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: -2,
        textShadow: `0 0 20px ${color}60`,
      }}
    >
      {prefix}
      {value.toLocaleString('pt-BR')}
      {suffix}
    </div>
  );
};

// ─── FLASH BLOOM ────────────────────────────────────────────────

interface FlashBloomProps {
  triggerFrame: number;
  duration?: number;
  color?: string;
}

export const FlashBloom: React.FC<FlashBloomProps> = ({
  triggerFrame,
  duration = 8,
  color = 'white',
}) => {
  const frame = useCurrentFrame();
  const t = frame - triggerFrame;
  if (t < 0 || t > duration) return null;

  const opacity = interpolate(t, [0, duration], [0.4, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: color,
        opacity,
        zIndex: 100,
        pointerEvents: 'none',
      }}
    />
  );
};

// ─── SPEED LINES ────────────────────────────────────────────────

interface SpeedLinesProps {
  count?: number;
  color?: string;
  direction?: 'horizontal' | 'vertical';
}

export const SpeedLines: React.FC<SpeedLinesProps> = ({
  count = 8,
  color = COLORS.neonGreenDim,
  direction = 'horizontal',
}) => {
  const frame = useCurrentFrame();

  const lines = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      y: Math.random() * 100,
      width: 150 + Math.random() * 300,
      height: 2 + Math.random() * 3,
      speed: 8 + Math.random() * 12,
      offset: Math.random() * 20,
    }));
  }, [count]);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {lines.map((line) => {
        const cycle = (frame + line.offset) % line.speed;
        const x = interpolate(cycle, [0, line.speed], [-500, 2400]);
        const opacity = interpolate(cycle, [0, line.speed / 2, line.speed], [0, 0.3, 0]);

        return (
          <div
            key={line.id}
            style={{
              position: 'absolute',
              top: `${line.y}%`,
              left: 0,
              width: line.width,
              height: line.height,
              borderRadius: 4,
              background: color,
              transform: direction === 'horizontal' ? `translateX(${x}px)` : `translateY(${x}px) rotate(90deg)`,
              opacity,
            }}
          />
        );
      })}
    </div>
  );
};
