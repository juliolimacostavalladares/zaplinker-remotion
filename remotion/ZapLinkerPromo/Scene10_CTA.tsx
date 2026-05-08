import React from 'react';
import { Zap, ArrowRight, Check, Star, Globe, TrendingUp, Users } from 'lucide-react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';
import { COLORS } from './constants';
import {
  AmbientBackground,
  CameraRig,
  NeonText,
  KineticText,
  FloatingElement,
  FlashBloom,
  GlassCard,
  MagneticCursor,
  DynamicBlur,
} from './atoms';

export const Scene10_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entry
  const entryOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Camera
  const cameraZ = interpolate(frame, [0, 80], [350, 0], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });
  const cameraRotateY = interpolate(frame, [0, 240], [6, -6], { easing: Easing.inOut(Easing.sin) });

  // Animations
  const logoSpring = spring({ frame: frame - 15, fps, config: { damping: 10, mass: 0.8 } });
  const ctaSpring = spring({ frame: frame - 60, fps, config: { damping: 12, mass: 0.7 } });

  // Cursor
  const cursorX = interpolate(frame, [80, 140], [1500, 960], { easing: Easing.out(Easing.quad) });
  const cursorY = interpolate(frame, [80, 140], [900, 600], { easing: Easing.out(Easing.quad) });
  const isCursorOver = frame > 140;
  const buttonReactScale = interpolate(frame, [140, 145, 155], [1, 0.94, 1], { extrapolateRight: 'clamp' });

  // Plan Cards
  const planSprings = [
    spring({ frame: frame - 80, fps, config: { damping: 14 } }),
    spring({ frame: frame - 95, fps, config: { damping: 14 } }),
    spring({ frame: frame - 110, fps, config: { damping: 14 } }),
  ];

  return (
    <div
      style={{
        width: '100%', height: '100%',
        background: COLORS.bgDeep,
        position: 'relative',
        opacity: entryOpacity,
        transformStyle: 'preserve-3d',
      }}
    >
      <AmbientBackground color1={COLORS.neonGreen} color2={COLORS.purple} opacity={0.3} />

      <CameraRig translateZ={cameraZ} rotateY={cameraRotateY}>
        {/* Main Logo & Title */}
        <div style={{ position: 'absolute', left: '50%', top: '32%', transform: `translate(-50%, -50%) translateZ(60px) scale(${logoSpring})`, textAlign: 'center', transformStyle: 'preserve-3d' }}>
          <div style={{
            width: 140, height: 140, borderRadius: 36,
            background: `linear-gradient(135deg, ${COLORS.neonGreen}, ${COLORS.purple})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 32px', boxShadow: `0 0 100px ${COLORS.neonGreenDim}, 0 15px 0 rgba(0,0,0,0.4)`,
            transform: 'translateZ(40px)', transformStyle: 'preserve-3d'
          }}>
            <Zap size={72} color={COLORS.bgDeep} fill={COLORS.bgDeep} />
          </div>

          <NeonText text="ZapLinker" fontSize={140} fontWeight={900} color={COLORS.white} glowIntensity={2} letterSpacing={-8} />
          <div style={{ marginTop: 12, color: COLORS.whiteDim, fontSize: 26, fontWeight: 700, letterSpacing: 6, textTransform: 'uppercase', opacity: 0.9 }}>Escalabilidade Sem Limites</div>
        </div>

        {/* Plan Cards Row */}
        <div style={{ position: 'absolute', left: '50%', top: '78%', transform: 'translate(-50%, -50%)', display: 'flex', gap: 24, transformStyle: 'preserve-3d' }}>
          {[
            { label: 'Starter', price: 'Grátis', color: COLORS.whiteDim, spring: planSprings[0], z: 40 },
            { label: 'Pro', price: 'R$ 97', color: COLORS.neonGreen, popular: true, spring: planSprings[1], z: 80 },
            { label: 'Enterprise', price: 'Sob Consulta', color: COLORS.purple, spring: planSprings[2], z: 40 },
          ].map((plan, idx) => (
            <div key={idx} style={{ transform: `translate3d(0, 0, ${plan.z}px) scale(${plan.spring})`, opacity: plan.spring }}>
              <GlassCard borderColor={plan.popular ? `${plan.color}40` : undefined} style={{ width: 220, padding: '24px 20px', textAlign: 'center' }}>
                <div style={{ color: COLORS.whiteUltraDim, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', marginBottom: 8 }}>{plan.label}</div>
                <div style={{ color: plan.color, fontSize: 28, fontWeight: 900, marginBottom: 4 }}>{plan.price}</div>
                {plan.popular && <div style={{ display: 'inline-block', padding: '3px 10px', borderRadius: 8, background: `${plan.color}20`, color: plan.color, fontSize: 10, fontWeight: 900 }}>MAIS VENDIDO</div>}
              </GlassCard>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div style={{
          position: 'absolute', left: '50%', top: '56%',
          transform: `translate(-50%, -50%) translate3d(0, 0, ${isCursorOver ? 120 : 80}px) scale(${ctaSpring * buttonReactScale})`,
          opacity: ctaSpring, transformStyle: 'preserve-3d', transition: 'all 0.3s'
        }}>
          <DynamicBlur blurAmount={isCursorOver ? 0 : 2}>
            <div style={{
              padding: '28px 80px', borderRadius: 28,
              background: `linear-gradient(135deg, ${COLORS.neonGreen}, #00c264)`,
              boxShadow: `0 0 80px ${COLORS.neonGreenDim}, 0 12px 0 rgba(0,0,0,0.4)`,
              display: 'flex', alignItems: 'center', gap: 20, cursor: 'pointer',
              transformStyle: 'preserve-3d'
            }}>
              <span style={{ color: COLORS.bgDeep, fontSize: 32, fontWeight: 900, fontFamily: 'Inter', letterSpacing: -1 }}>Transformar meu WhatsApp</span>
              <ArrowRight size={36} color={COLORS.bgDeep} strokeWidth={4} />
            </div>
          </DynamicBlur>
        </div>

        {/* Website URL */}
        <div style={{ position: 'absolute', left: '50%', top: '66%', transform: 'translate(-50%, -50%) translateZ(30px)', opacity: interpolate(frame, [100, 120], [0, 1]) }}>
          <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.whiteDim, letterSpacing: 2 }}>
            Acesse agora: <span style={{ color: COLORS.neonGreen, fontWeight: 900 }}>zaplinker.com</span>
          </div>
        </div>

        {/* Floating Trust Badges */}
        {[
          { icon: <Users size={20} />, text: '+10k Empresas', x: -480, y: -200, z: 150 },
          { icon: <Star size={20} />, text: '4.9/5 Estrelas', x: 480, y: -150, z: 120 },
          { icon: <TrendingUp size={20} />, text: 'Líder em ROI', x: -450, y: 150, z: 100 },
          { icon: <Globe size={20} />, text: 'Global Ready', x: 450, y: 200, z: 180 },
        ].map((badge, idx) => (
          <div key={idx} style={{ 
            position: 'absolute', left: `calc(50% + ${badge.x}px)`, top: `calc(50% + ${badge.y}px)`,
            transform: `translate3d(0, 0, ${badge.z}px)`, opacity: interpolate(frame, [120 + idx * 10, 140 + idx * 10], [0, 0.8], { extrapolateRight: 'clamp' })
          }}>
            <FloatingElement amplitude={12} speed={0.02} phase={idx * 45}>
              <GlassCard style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ color: COLORS.neonGreen }}>{badge.icon}</span>
                <span style={{ color: COLORS.white, fontSize: 15, fontWeight: 800 }}>{badge.text}</span>
              </GlassCard>
            </FloatingElement>
          </div>
        ))}
      </CameraRig>

      <FlashBloom triggerFrame={5} duration={15} />
    </div>
  );
};
