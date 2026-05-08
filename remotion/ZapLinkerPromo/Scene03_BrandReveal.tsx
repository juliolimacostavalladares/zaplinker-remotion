import React from 'react';
import { Zap, Shield, Globe, Award } from 'lucide-react';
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
  FlashBloom,
  SpeedLines,
  DynamicBlur,
  GlassCard,
  FloatingElement,
} from './atoms';

export const Scene03_BrandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Energy wipe progress
  const wipeProgress = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

  // Entry & Exit
  const exitOpacity = interpolate(frame, [150, 180], [1, 0], { extrapolateLeft: 'clamp' });

  // Logo spring
  const logoSpring = spring({ frame: frame - 20, fps, config: { damping: 10, mass: 0.8 } });
  const logoZ = interpolate(logoSpring, [0, 1], [400, 50]);
  const logoOpacity = interpolate(logoSpring, [0, 0.5], [0, 1]);

  // Tagline spring
  const taglineSpring = spring({ frame: frame - 45, fps, config: { damping: 12 } });

  // Camera
  const cameraZ = interpolate(frame, [15, 60], [300, 0], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });
  const cameraRotateX = interpolate(frame, [0, 180], [6, 2], { easing: Easing.inOut(Easing.sin) });
  const cameraRotateY = interpolate(frame, [0, 180], [-4, 4], { easing: Easing.inOut(Easing.sin) });

  return (
    <div
      style={{
        width: '100%', height: '100%',
        background: COLORS.bgDeep,
        position: 'relative',
        opacity: exitOpacity,
        transformStyle: 'preserve-3d',
      }}
    >
      <AmbientBackground color1={COLORS.neonGreen} color2={COLORS.purple} opacity={0.25} />

      <CameraRig translateZ={cameraZ} rotateX={cameraRotateX} rotateY={cameraRotateY}>
        {/* Floating Premium Badges */}
        {[
          { icon: <Shield size={20} color={COLORS.neonGreen} />, text: 'Segurança Militar', x: -450, y: -150, z: 120, delay: 40 },
          { icon: <Globe size={20} color={COLORS.blue} />, text: 'Escala Global', x: 450, y: -100, z: 150, delay: 50 },
          { icon: <Award size={20} color={COLORS.purple} />, text: 'Líder de Mercado', x: -400, y: 150, z: 100, delay: 60 },
        ].map((badge, idx) => {
          const s = spring({ frame: frame - badge.delay, fps, config: { damping: 12 } });
          return (
            <div key={idx} style={{ 
              position: 'absolute', left: `calc(50% + ${badge.x}px)`, top: `calc(50% + ${badge.y}px)`,
              transform: `translate3d(0, 0, ${badge.z}px) scale(${s})`, opacity: s,
              transformStyle: 'preserve-3d'
            }}>
              <FloatingElement amplitude={10} speed={0.02} phase={idx * 30}>
                <GlassCard style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 10 }}>
                  {badge.icon}
                  <span style={{ color: COLORS.white, fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap' }}>{badge.text}</span>
                </GlassCard>
              </FloatingElement>
            </div>
          );
        })}

        {/* Brand Logo Section */}
        <div style={{ 
          position: 'absolute', left: '50%', top: '45%', 
          transform: `translate(-50%, -50%) translateZ(${logoZ}px) scale(${logoSpring})`,
          textAlign: 'center', opacity: logoOpacity, transformStyle: 'preserve-3d'
        }}>
          <DynamicBlur blurAmount={interpolate(logoSpring, [0, 0.8, 1], [10, 2, 0])}>
            <div style={{ 
              width: 140, height: 140, borderRadius: 36, 
              background: `linear-gradient(135deg, ${COLORS.neonGreen}, ${COLORS.purple})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 32px', boxShadow: `0 0 80px ${COLORS.neonGreenDim}, 0 15px 0 rgba(0,0,0,0.4)`,
              transform: 'translateZ(40px)', transformStyle: 'preserve-3d'
            }}>
              <Zap size={72} color={COLORS.bgDeep} fill={COLORS.bgDeep} />
            </div>

            <NeonText text="ZapLinker" fontSize={130} fontWeight={900} color={COLORS.white} glowIntensity={1.8} letterSpacing={-6} />
            
            <div style={{ 
              marginTop: 24, opacity: taglineSpring, 
              transform: `translateZ(-20px) translateY(${(1 - taglineSpring) * 20}px)` 
            }}>
              <div style={{ fontSize: 28, fontWeight: 700, fontFamily: 'Inter', color: COLORS.whiteDim, letterSpacing: 6, textTransform: 'uppercase' }}>
                O Futuro das Vendas no WhatsApp
              </div>
            </div>
          </DynamicBlur>
        </div>

        {/* 3D Particle Storm */}
        {Array.from({ length: 30 }, (_, i) => {
          const startZ = 500 + i * 25;
          const endZ = -300;
          const p = ( (frame + i * 4) % 80 ) / 80;
          const z = interpolate(p, [0, 1], [startZ, endZ]);
          const x = (Math.sin(i * 1.5) * 800);
          const y = (Math.cos(i * 1.5) * 800);
          return (
            <div key={i} style={{ 
              position: 'absolute', left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`,
              width: 8, height: 8, borderRadius: '50%', background: i % 2 === 0 ? COLORS.neonGreen : COLORS.purple,
              opacity: interpolate(p, [0, 0.2, 0.8, 1], [0, 0.7, 0.7, 0]),
              transform: `translateZ(${z}px)`, boxShadow: `0 0 15px ${COLORS.neonGreenDim}`
            }} />
          );
        })}
      </CameraRig>

      <FlashBloom triggerFrame={20} duration={12} color={COLORS.neonGreen} />
    </div>
  );
};
