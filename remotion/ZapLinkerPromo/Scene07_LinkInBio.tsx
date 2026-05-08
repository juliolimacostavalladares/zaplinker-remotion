import React from 'react';
import { ShoppingCart, MessageCircle, Smartphone, Mail, Camera, Zap, Link as LinkIcon, Gem, Palette } from 'lucide-react';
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
  SmartphoneMockup,
  KineticText,
  FloatingElement,
  useStaggeredSprings,
  GlassCard,
} from './atoms';

const BIO_LINKS = [
  { icon: <ShoppingCart size={22} color="#00E676" />, label: 'Loja Oficial', color: '#00E676', clicks: '2.4k' },
  { icon: <MessageCircle size={22} color="#25D366" />, label: 'Suporte VIP', color: '#25D366', clicks: '8.1k' },
  { icon: <Smartphone size={22} color="#7C3AED" />, label: 'Nosso App', color: '#7C3AED', clicks: '1.2k' },
  { icon: <Mail size={22} color="#3B82F6" />, label: 'Newsletter', color: '#3B82F6', clicks: '956' },
  { icon: <Camera size={22} color="#E1306C" />, label: 'Instagram', color: '#E1306C', clicks: '3.7k' },
];

export const Scene07_LinkInBio: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entry & Exit
  const entryOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [210, 240], [1, 0], { extrapolateLeft: 'clamp' });

  // Camera - Elegant Pan
  const cameraRotateY = interpolate(frame, [0, 240], [12, -8], { easing: Easing.inOut(Easing.sin) });
  const cameraRotateX = interpolate(frame, [0, 240], [4, -2], { easing: Easing.inOut(Easing.sin) });

  // Staggered Springs
  const linkSprings = useStaggeredSprings(BIO_LINKS.length, 30, 8);
  const badgeSprings = useStaggeredSprings(3, 50, 15);

  return (
    <div
      style={{
        width: '100%', height: '100%',
        background: COLORS.bgDeep,
        position: 'relative',
        opacity: entryOpacity * exitOpacity,
        transformStyle: 'preserve-3d',
      }}
    >
      <AmbientBackground color1={COLORS.purple} color2={COLORS.neonGreen} opacity={0.15} />

      <CameraRig rotateY={cameraRotateY} rotateX={cameraRotateX}>
        {/* Title Layer - translateZ(60px) */}
        <div style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) translateZ(60px)', textAlign: 'center', zIndex: 10 }}>
          <KineticText text="Link na Bio Premium" fontSize={56} delay={5} />
        </div>

        {/* Smartphone Perspective Container - translateZ(40px) */}
        <div style={{ position: 'absolute', left: '50%', top: '55%', transform: `translate(-50%, -50%) translateZ(40px)`, transformStyle: 'preserve-3d' }}>
          <FloatingElement amplitude={10} speed={0.02} phase={0}>
            <div style={{ transform: `rotateY(${interpolate(frame, [0, 60], [20, 0], { extrapolateRight: 'clamp' })}deg)`, transformStyle: 'preserve-3d' }}>
              <SmartphoneMockup width={340} height={660} glowColor={`${COLORS.neonGreen}20`}>
                <div style={{ width: '100%', height: '100%', background: `linear-gradient(180deg, #0b141a, #05080a)`, padding: '50px 24px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  
                  {/* Profile Header - translateZ(20px) */}
                  <div style={{ transform: 'translateZ(20px)', textAlign: 'center', marginBottom: 32 }}>
                    <div style={{ width: 72, height: 72, borderRadius: '50%', background: `linear-gradient(135deg, ${COLORS.neonGreen}, ${COLORS.purple})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${COLORS.neonGreenDim}`, margin: '0 auto 16px' }}>
                      <Zap size={36} color="white" fill="white" />
                    </div>
                    <div style={{ color: COLORS.white, fontSize: 20, fontWeight: 800, fontFamily: 'Inter' }}>@zaplinker</div>
                    <div style={{ color: COLORS.whiteUltraDim, fontSize: 13, fontWeight: 500, marginTop: 4 }}>Bio link inteligente para seu negócio</div>
                  </div>

                  {/* Staggered Links - translateZ(10px) */}
                  <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12, transformStyle: 'preserve-3d' }}>
                    {BIO_LINKS.map((link, idx) => (
                      <div key={idx} style={{ 
                        transform: `translate3d(${(1 - linkSprings[idx]) * 40}px, 0, 10px) scale(${linkSprings[idx]})`, 
                        opacity: linkSprings[idx],
                      }}>
                        <div style={{ 
                          width: '100%', padding: '14px 18px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                          display: 'flex', alignItems: 'center', gap: 16, transition: 'background 0.3s'
                        }}>
                          <div style={{ width: 44, height: 44, borderRadius: 12, background: `${link.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{link.icon}</div>
                          <div style={{ flex: 1, color: COLORS.white, fontSize: 15, fontWeight: 700 }}>{link.label}</div>
                          <div style={{ color: link.color, fontSize: 12, fontWeight: 800 }}>{link.clicks}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: 'auto', color: COLORS.whiteUltraDim, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Zap size={14} color={COLORS.neonGreen} /> Powered by ZapLinker
                  </div>
                </div>
              </SmartphoneMockup>
            </div>
          </FloatingElement>
        </div>

        {/* Floating Badges - High Parallax Depth */}
        {[
          { text: 'Visual Premium', icon: <Gem size={22} color={COLORS.purple} />, x: -380, y: -80, z: 80 },
          { text: 'Customizável', icon: <Palette size={22} color={COLORS.blue} />, x: 380, y: 20, z: 100 },
          { text: 'App Nativo', icon: <Smartphone size={22} color={COLORS.neonGreen} />, x: -340, y: 150, z: 120 },
        ].map((badge, idx) => (
          <div key={idx} style={{ 
            position: 'absolute', left: `calc(50% + ${badge.x}px)`, top: `calc(50% + ${badge.y}px)`,
            transform: `translate3d(0, 0, ${badge.z}px) scale(${badgeSprings[idx]})`, opacity: badgeSprings[idx]
          }}>
            <FloatingElement amplitude={8} speed={0.02} phase={idx * 40}>
              <GlassCard style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ display: 'flex' }}>{badge.icon}</span>
                <span style={{ color: COLORS.white, fontSize: 15, fontWeight: 700 }}>{badge.text}</span>
              </GlassCard>
            </FloatingElement>
          </div>
        ))}

        {/* Footer - translateZ(50px) */}
        <div style={{ position: 'absolute', bottom: 50, left: '50%', transform: 'translateX(-50%) translateZ(50px)', textAlign: 'center' }}>
          <KineticText text="Eleve sua Presença Digital." fontSize={24} color={COLORS.whiteDim} delay={80} />
        </div>
      </CameraRig>
    </div>
  );
};
