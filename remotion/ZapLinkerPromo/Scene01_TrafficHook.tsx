import React from 'react';
import { MessageCircle, DollarSign, MousePointerClick, TrendingDown, AlertCircle, Zap } from 'lucide-react';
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
  FloatingElement,
  GlassCard,
  KineticText,
  FlashBloom,
  useStaggeredSprings,
} from './atoms';

const AD_METRICS = [
  { label: 'Investido', value: 'R$ 4.200', icon: <DollarSign size={18} color="#EF4444" />, color: '#EF4444' },
  { label: 'Cliques', value: '1.847', icon: <MousePointerClick size={18} color={COLORS.neonGreen} />, color: COLORS.neonGreen },
  { label: 'Conversões', value: '12', icon: <TrendingDown size={18} color="#EF4444" />, color: '#EF4444' },
];

const CHAT_MSGS = [
  { name: 'João M.', text: 'Oi, vi o anúncio...', time: '14:32', unread: true },
  { name: 'Maria S.', text: 'Quero saber o preço', time: '14:28', unread: true },
  { name: 'Carlos R.', text: 'Tem disponível?', time: '14:15', unread: true },
  { name: 'Ana P.', text: 'Vocês entregam?', time: '13:58', unread: true },
  { name: 'Pedro L.', text: 'Olá! Interesse no...', time: '13:45', unread: false },
  { name: 'Luísa F.', text: 'Boa tarde, gostaria...', time: '13:30', unread: false },
];

export const Scene01_TrafficHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitOpacity = interpolate(frame, [130, 150], [1, 0], { extrapolateLeft: 'clamp' });
  const cameraZ = interpolate(frame, [0, 40], [400, 0], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });
  const cameraRotateY = interpolate(frame, [0, 150], [-8, 4], { easing: Easing.inOut(Easing.sin) });
  const cameraRotateX = interpolate(frame, [0, 150], [4, -2], { easing: Easing.inOut(Easing.sin) });

  const phoneSpring = spring({ frame, fps, config: { damping: 14, mass: 0.9 } });
  const msgSprings = useStaggeredSprings(CHAT_MSGS.length, 25, 6);
  const metricSprings = useStaggeredSprings(AD_METRICS.length, 50, 10);

  const notifCount = Math.min(Math.floor(interpolate(frame, [20, 100], [0, 47])), 47);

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
      <AmbientBackground color1={COLORS.neonGreen} color2={COLORS.red} opacity={0.12} />

      <CameraRig rotateY={cameraRotateY} rotateX={cameraRotateX} translateZ={cameraZ}>
        {/* Title */}
        <div style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) translateZ(60px)', textAlign: 'center', zIndex: 10 }}>
          <KineticText text="Tráfego Pago → WhatsApp" fontSize={52} delay={5} />
        </div>

        {/* Center Smartphone - WhatsApp Chat List */}
        <div style={{
          position: 'absolute', left: '50%', top: '55%',
          transform: `translate(-50%, -50%) translate3d(0, ${(1 - phoneSpring) * 300}px, 50px) scale(${0.85 + phoneSpring * 0.15})`,
          opacity: phoneSpring, transformStyle: 'preserve-3d'
        }}>
          <FloatingElement amplitude={8} speed={0.02}>
            <div style={{ transform: `rotateY(${interpolate(frame, [0, 60], [-15, 0], { extrapolateRight: 'clamp' })}deg)`, transformStyle: 'preserve-3d' }}>
              <SmartphoneMockup width={320} height={640} glowColor={`${COLORS.neonGreen}20`}>
                <div style={{ width: '100%', height: '100%', background: COLORS.bgDeep }}>
                  {/* WhatsApp Header */}
                  <div style={{
                    padding: '40px 18px 12px', background: '#075E54',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}>
                    <div style={{ color: 'white', fontSize: 18, fontWeight: 700, fontFamily: 'Inter' }}>WhatsApp</div>
                    <div style={{
                      background: '#EF4444', borderRadius: 12, padding: '2px 8px',
                      color: 'white', fontSize: 11, fontWeight: 800, fontFamily: 'Inter',
                    }}>
                      {notifCount}+
                    </div>
                  </div>

                  {/* Chat List */}
                  <div style={{ padding: '8px 0', display: 'flex', flexDirection: 'column' }}>
                    {CHAT_MSGS.map((msg, idx) => (
                      <div key={idx} style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: '12px 18px',
                        background: msg.unread ? 'rgba(0, 230, 118, 0.04)' : 'transparent',
                        opacity: msgSprings[idx],
                        transform: `translateX(${(1 - msgSprings[idx]) * 30}px)`,
                      }}>
                        <div style={{
                          width: 44, height: 44, borderRadius: '50%',
                          background: `linear-gradient(135deg, ${COLORS.bgCard}, ${COLORS.bgCardBorder})`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}>
                          <MessageCircle size={20} color="rgba(255,255,255,0.4)" />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ color: COLORS.white, fontSize: 14, fontWeight: 700, fontFamily: 'Inter' }}>{msg.name}</div>
                            <div style={{ color: msg.unread ? COLORS.neonGreen : COLORS.whiteUltraDim, fontSize: 10, fontFamily: 'Inter' }}>{msg.time}</div>
                          </div>
                          <div style={{ color: COLORS.whiteUltraDim, fontSize: 12, fontFamily: 'Inter', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{msg.text}</div>
                        </div>
                        {msg.unread && (
                          <div style={{
                            width: 20, height: 20, borderRadius: '50%',
                            background: COLORS.neonGreen, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: COLORS.bgDeep, fontSize: 10, fontWeight: 900, flexShrink: 0,
                          }}>1</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </SmartphoneMockup>
            </div>
          </FloatingElement>
        </div>

        {/* Left: Ad Metrics Cards */}
        {AD_METRICS.map((metric, idx) => (
          <div key={idx} style={{
            position: 'absolute',
            left: 80,
            top: 280 + idx * 110,
            transform: `translate3d(0, 0, ${80 + idx * 20}px) scale(${metricSprings[idx]})`,
            opacity: metricSprings[idx],
          }}>
            <FloatingElement amplitude={5} speed={0.02} phase={idx * 25}>
              <GlassCard borderColor={`${metric.color}20`} glowColor={`${metric.color}10`} style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: `${metric.color}15`, border: `1px solid ${metric.color}25`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {metric.icon}
                </div>
                <div>
                  <div style={{ color: COLORS.whiteUltraDim, fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>{metric.label}</div>
                  <div style={{ color: metric.color, fontSize: 22, fontWeight: 900, letterSpacing: -0.5 }}>{metric.value}</div>
                </div>
              </GlassCard>
            </FloatingElement>
          </div>
        ))}

        {/* Right: Warning Badge */}
        <div style={{
          position: 'absolute', right: 80, top: 350,
          transform: `translate3d(0, 0, 100px) scale(${interpolate(frame, [70, 90], [0, 1], { extrapolateRight: 'clamp' })})`,
          opacity: interpolate(frame, [70, 90], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <FloatingElement amplitude={6} speed={0.025} phase={50}>
            <GlassCard borderColor="rgba(239, 68, 68, 0.3)" glowColor="rgba(239, 68, 68, 0.15)" style={{ padding: '18px 28px', display: 'flex', alignItems: 'center', gap: 14 }}>
              <AlertCircle size={28} color="#EF4444" />
              <div>
                <div style={{ color: '#EF4444', fontSize: 16, fontWeight: 800 }}>Leads Perdidos</div>
                <div style={{ color: COLORS.whiteUltraDim, fontSize: 12, fontWeight: 500 }}>Sem resposta em 24h</div>
              </div>
            </GlassCard>
          </FloatingElement>
        </div>

        {/* Footer */}
        <div style={{ position: 'absolute', bottom: 80, left: '50%', transform: 'translateX(-50%) translateZ(40px)', textAlign: 'center' }}>
          <KineticText text="Seus leads estão caindo no vazio?" fontSize={26} color={COLORS.whiteDim} delay={40} />
        </div>
      </CameraRig>

      <FlashBloom triggerFrame={0} duration={8} color={COLORS.redGlow} />
    </div>
  );
};
