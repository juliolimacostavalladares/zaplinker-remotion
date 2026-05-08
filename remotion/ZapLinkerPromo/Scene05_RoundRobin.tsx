import React from 'react';
import { Zap, User, Check, ArrowDown, RefreshCw, BarChart2, Clock } from 'lucide-react';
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
  GlassCard,
  KineticText,
  FloatingElement,
  FlashBloom,
  useStaggeredSprings,
} from './atoms';

const SELLERS_RR = [
  { label: 'Time Alpha', initials: 'TA', leads: 0, color: COLORS.neonGreen },
  { label: 'Time Beta', initials: 'TB', leads: 0, color: COLORS.purple },
  { label: 'Time Gamma', initials: 'TG', leads: 0, color: COLORS.blue },
];

const LEAD_NAMES = ['João M.', 'Maria S.', 'Carlos R.', 'Ana P.', 'Pedro L.', 'Luísa F.', 'Ricardo B.', 'Fernanda K.', 'Marcos T.'];

export const Scene05_RoundRobin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [240, 270], [1, 0], { extrapolateLeft: 'clamp' });

  const cameraRotateY = interpolate(frame, [0, 270], [-5, 5], { easing: Easing.inOut(Easing.sin) });
  const cameraRotateX = interpolate(frame, [0, 270], [3, -1], { easing: Easing.inOut(Easing.sin) });

  const sellerSprings = useStaggeredSprings(SELLERS_RR.length, 30, 8);

  // Count leads per seller based on frame
  const totalLeadsArrived = Math.min(Math.floor(interpolate(frame, [60, 230], [0, 9], { extrapolateRight: 'clamp' })), 9);
  const sellerLeads = [0, 0, 0];
  for (let i = 0; i < totalLeadsArrived; i++) {
    sellerLeads[i % 3]++;
  }

  // Active lead animation
  const currentLeadIdx = Math.floor(interpolate(frame, [60, 230], [0, 9], { extrapolateRight: 'clamp' }));
  const currentTarget = currentLeadIdx % 3;
  const leadProgress = interpolate((frame - 60) % 19, [0, 8, 12, 18], [0, 0, 0.5, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ width: '100%', height: '100%', background: COLORS.bgDeep, position: 'relative', opacity: entryOpacity * exitOpacity, transformStyle: 'preserve-3d' }}>
      <AmbientBackground color1={COLORS.neonGreen} color2={COLORS.purple} opacity={0.15} />

      <CameraRig rotateY={cameraRotateY} rotateX={cameraRotateX}>
        {/* Title */}
        <div style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) translateZ(60px)', textAlign: 'center', zIndex: 10 }}>
          <KineticText text="Roteamento Inteligente" fontSize={52} delay={5} />
          <div style={{
            opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' }),
            marginTop: 10, color: COLORS.neonGreen, fontWeight: 800, fontSize: 16, letterSpacing: 2, textTransform: 'uppercase'
          }}>
            Round-Robin Automático
          </div>
        </div>

        {/* Central Hub Card */}
        <div style={{
          position: 'absolute', left: '50%', top: 260,
          transform: `translate(-50%, 0) translate3d(0, 0, 40px) scale(${spring({ frame: frame - 15, fps, config: { damping: 12 } })})`,
          transformStyle: 'preserve-3d'
        }}>
          <GlassCard borderColor={COLORS.neonGreenDim} glowColor={`${COLORS.neonGreen}15`} style={{ padding: '20px 32px', display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: `linear-gradient(135deg, ${COLORS.neonGreen}, ${COLORS.purple})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 30px ${COLORS.neonGreenDim}`,
            }}>
              <Zap size={28} color={COLORS.bgDeep} fill={COLORS.bgDeep} />
            </div>
            <div>
              <div style={{ color: COLORS.white, fontSize: 18, fontWeight: 800, fontFamily: 'Inter' }}>ZapLinker Engine</div>
              <div style={{ color: COLORS.neonGreen, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                <RefreshCw size={12} /> Distribuindo automaticamente
              </div>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'center' }}>
              <div style={{ color: COLORS.neonGreen, fontSize: 28, fontWeight: 900 }}>{totalLeadsArrived}</div>
              <div style={{ color: COLORS.whiteUltraDim, fontSize: 9, fontWeight: 700, textTransform: 'uppercase' }}>Leads</div>
            </div>
          </GlassCard>
        </div>

        {/* Animated Lead Orb moving to target */}
        {frame > 60 && frame < 230 && leadProgress < 1 && (
          <div style={{
            position: 'absolute', left: '50%', top: interpolate(leadProgress, [0, 1], [370, 480]),
            transform: `translate(${interpolate(leadProgress, [0, 1], [0, (currentTarget - 1) * 340])}px, 0) translateZ(80px)`,
            width: 12, height: 12, borderRadius: '50%',
            background: SELLERS_RR[currentTarget].color,
            boxShadow: `0 0 20px ${SELLERS_RR[currentTarget].color}`,
            zIndex: 50,
          }} />
        )}

        {/* Arrow indicators */}
        <div style={{
          position: 'absolute', left: '50%', top: 380,
          transform: 'translate(-50%, 0) translateZ(30px)',
          display: 'flex', gap: 300, opacity: interpolate(frame, [40, 55], [0, 0.4], { extrapolateRight: 'clamp' }),
        }}>
          {[0, 1, 2].map(i => (
            <ArrowDown key={i} size={24} color={SELLERS_RR[i].color} style={{ opacity: sellerSprings[i] }} />
          ))}
        </div>

        {/* Seller Cards */}
        <div style={{
          position: 'absolute', left: '50%', top: 450,
          transform: 'translate(-50%, 0)',
          display: 'flex', gap: 28, transformStyle: 'preserve-3d',
        }}>
          {SELLERS_RR.map((seller, idx) => (
            <div key={idx} style={{
              transform: `translate3d(0, 0, 40px) scale(${sellerSprings[idx]})`,
              opacity: sellerSprings[idx], transformStyle: 'preserve-3d'
            }}>
              <FloatingElement amplitude={4} speed={0.02} phase={idx * 25}>
                <GlassCard borderColor={`${seller.color}25`} glowColor={`${seller.color}10`} style={{ width: 280, padding: 0, overflow: 'hidden' }}>
                  {/* Card Header */}
                  <div style={{ padding: '20px 20px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{
                        width: 48, height: 48, borderRadius: 14,
                        background: `${seller.color}15`, border: `2px solid ${seller.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: seller.color, fontSize: 16, fontWeight: 900, fontFamily: 'Inter',
                      }}>
                        {seller.initials}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: COLORS.white, fontSize: 15, fontWeight: 800 }}>{seller.label}</div>
                        <div style={{ color: COLORS.whiteUltraDim, fontSize: 11, fontWeight: 600 }}>Vendedor ativo</div>
                      </div>
                      <div style={{
                        width: 10, height: 10, borderRadius: '50%',
                        background: COLORS.neonGreen, boxShadow: `0 0 8px ${COLORS.neonGreen}`,
                      }} />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '14px 20px 20px' }}>
                    {/* Lead Count */}
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
                      <div style={{ color: seller.color, fontSize: 36, fontWeight: 900 }}>{sellerLeads[idx]}</div>
                      <div style={{ color: COLORS.whiteUltraDim, fontSize: 12, fontWeight: 600 }}>leads recebidos</div>
                    </div>

                    {/* Lead Names */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {Array.from({ length: sellerLeads[idx] }, (_, i) => {
                        const leadName = LEAD_NAMES[idx + i * 3] || `Lead ${i + 1}`;
                        return (
                          <div key={i} style={{
                            display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px',
                            borderRadius: 8, background: 'rgba(255,255,255,0.02)',
                          }}>
                            <User size={12} color={seller.color} />
                            <div style={{ color: COLORS.white, fontSize: 11, fontWeight: 600, flex: 1 }}>{leadName}</div>
                            <Check size={12} color={COLORS.neonGreen} />
                          </div>
                        );
                      })}
                    </div>

                    {/* Status Badge */}
                    <div style={{
                      marginTop: 14, padding: '8px 14px', borderRadius: 10,
                      background: `${seller.color}08`, border: `1px solid ${seller.color}15`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                      color: seller.color, fontSize: 10, fontWeight: 800, textTransform: 'uppercase',
                    }}>
                      <BarChart2 size={12} /> Carga equilibrada
                    </div>
                  </div>
                </GlassCard>
              </FloatingElement>
            </div>
          ))}
        </div>

        {/* Floating Badges */}
        <div style={{
          position: 'absolute', right: 60, top: 260,
          transform: `translate3d(0, 0, 100px) scale(${interpolate(frame, [80, 100], [0, 1], { extrapolateRight: 'clamp' })})`,
          opacity: interpolate(frame, [80, 100], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <FloatingElement amplitude={5} speed={0.02} phase={30}>
            <GlassCard style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Clock size={18} color={COLORS.neonGreen} />
              <div>
                <div style={{ color: COLORS.neonGreen, fontSize: 16, fontWeight: 900 }}>0.3s</div>
                <div style={{ color: COLORS.whiteUltraDim, fontSize: 9, fontWeight: 600, textTransform: 'uppercase' }}>Tempo de Rota</div>
              </div>
            </GlassCard>
          </FloatingElement>
        </div>

        {/* Footer */}
        <div style={{ position: 'absolute', bottom: 50, left: '50%', transform: 'translateX(-50%) translateZ(50px)', textAlign: 'center' }}>
          <KineticText text="Distribuição 100% Equilibrada. Zero Atrito." fontSize={22} color={COLORS.whiteDim} delay={80} />
        </div>
      </CameraRig>

      <FlashBloom triggerFrame={30} duration={6} color={COLORS.neonGreen} />
    </div>
  );
};
