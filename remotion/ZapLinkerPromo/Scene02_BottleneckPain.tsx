import React from 'react';
import { Flame, Moon, Inbox, AlertTriangle, Clock, MessageCircle, TrendingDown } from 'lucide-react';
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
  NeonText,
  KineticText,
  FlashBloom,
  useStaggeredSprings,
  FloatingElement,
} from './atoms';

const SELLERS = [
  { label: 'Ana Silva', leads: 24, responded: 3, status: 'overloaded' as const },
  { label: 'Carlos M.', leads: 2, responded: 2, status: 'idle' as const },
  { label: 'Julia R.', leads: 0, responded: 0, status: 'idle' as const },
];

const QUEUE_MSGS = [
  { name: 'Ricardo P.', time: '2h atrás', text: 'Olá, vi o anúncio...' },
  { name: 'Fernanda L.', time: '3h atrás', text: 'Quero comprar...' },
  { name: 'Marcos S.', time: '5h atrás', text: 'Tem disponível?' },
  { name: 'Patricia G.', time: '8h atrás', text: 'Boa tarde...' },
];

export const Scene02_BottleneckPain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [150, 180], [1, 0], { extrapolateLeft: 'clamp' });

  const cameraRotateX = interpolate(frame, [0, 60], [8, 3], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });
  const cameraRotateY = interpolate(frame, [0, 60], [-6, -2], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });

  const cardSprings = useStaggeredSprings(SELLERS.length, 25, 10);
  const queueSprings = useStaggeredSprings(QUEUE_MSGS.length, 60, 8);

  const shakeX = Math.sin(frame * 0.8) * 3 * interpolate(frame, [40, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ width: '100%', height: '100%', background: COLORS.bgDeep, position: 'relative', opacity: entryOpacity * exitOpacity, transformStyle: 'preserve-3d' }}>
      <AmbientBackground color1={COLORS.red} color2={COLORS.purple} opacity={0.12} />

      <CameraRig rotateX={cameraRotateX} rotateY={cameraRotateY}>
        {/* Title */}
        <div style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) translateZ(60px)', textAlign: 'center', zIndex: 10 }}>
          <NeonText text="O Gargalo do WhatsApp" fontSize={52} color={COLORS.red} glowIntensity={0.8} />
          <div style={{ marginTop: 10, color: COLORS.whiteDim, fontSize: 20, fontWeight: 500, opacity: interpolate(frame, [30, 50], [0, 1]) }}>
            Leads perdidos por falta de organização
          </div>
        </div>

        {/* Seller Cards Row */}
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', display: 'flex', gap: 28, transformStyle: 'preserve-3d' }}>
          {SELLERS.map((seller, idx) => {
            const isOverloaded = seller.status === 'overloaded';
            return (
              <div key={idx} style={{
                transform: `translate3d(0, 0, ${isOverloaded ? 50 : 20}px) scale(${cardSprings[idx]}) ${isOverloaded ? `translateX(${shakeX}px)` : ''}`,
                opacity: cardSprings[idx], transformStyle: 'preserve-3d'
              }}>
                <GlassCard
                  borderColor={isOverloaded ? 'rgba(239, 68, 68, 0.5)' : 'rgba(255,255,255,0.08)'}
                  glowColor={isOverloaded ? COLORS.redGlow : undefined}
                  style={{ width: 260, padding: 0, overflow: 'hidden' }}
                >
                  {/* Card Header */}
                  <div style={{
                    padding: '20px 20px 16px',
                    background: isOverloaded ? 'rgba(239, 68, 68, 0.08)' : 'transparent',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: '50%',
                        background: isOverloaded ? `linear-gradient(135deg, #EF4444, #991b1b)` : 'rgba(255,255,255,0.05)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: isOverloaded ? '0 0 20px rgba(239, 68, 68, 0.3)' : 'none',
                      }}>
                        {isOverloaded ? <Flame size={22} color="white" /> : <Moon size={22} color="rgba(255,255,255,0.3)" />}
                      </div>
                      <div>
                        <div style={{ color: COLORS.white, fontSize: 15, fontWeight: 800, fontFamily: 'Inter' }}>{seller.label}</div>
                        <div style={{ color: isOverloaded ? '#EF4444' : COLORS.whiteUltraDim, fontSize: 11, fontWeight: 600 }}>
                          {isOverloaded ? 'Sobrecarregada' : 'Aguardando'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '16px 20px' }}>
                    {isOverloaded ? (
                      <>
                        {/* Stats Row */}
                        <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                          <div style={{ flex: 1, padding: '10px', borderRadius: 12, background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.15)', textAlign: 'center' }}>
                            <div style={{ color: '#EF4444', fontSize: 24, fontWeight: 900 }}>{seller.leads}</div>
                            <div style={{ color: COLORS.whiteUltraDim, fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Na fila</div>
                          </div>
                          <div style={{ flex: 1, padding: '10px', borderRadius: 12, background: 'rgba(0, 230, 118, 0.05)', border: '1px solid rgba(0, 230, 118, 0.1)', textAlign: 'center' }}>
                            <div style={{ color: COLORS.neonGreen, fontSize: 24, fontWeight: 900 }}>{seller.responded}</div>
                            <div style={{ color: COLORS.whiteUltraDim, fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>Atendidos</div>
                          </div>
                        </div>

                        {/* Queue Preview */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {QUEUE_MSGS.map((msg, i) => (
                            <div key={i} style={{
                              display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                              borderRadius: 10, background: 'rgba(255,255,255,0.02)',
                              opacity: queueSprings[i], transform: `translateX(${(1 - queueSprings[i]) * 20}px)`,
                            }}>
                              <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(239, 68, 68, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <MessageCircle size={12} color="#EF4444" />
                              </div>
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ color: COLORS.white, fontSize: 11, fontWeight: 700 }}>{msg.name}</div>
                                <div style={{ color: COLORS.whiteUltraDim, fontSize: 9, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{msg.text}</div>
                              </div>
                              <div style={{ color: '#EF4444', fontSize: 8, fontWeight: 700, flexShrink: 0 }}>{msg.time}</div>
                            </div>
                          ))}
                        </div>

                        {/* Warning */}
                        <div style={{
                          marginTop: 14, padding: '10px 14px', background: 'rgba(239, 68, 68, 0.12)',
                          border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: 12,
                          display: 'flex', alignItems: 'center', gap: 8,
                          color: '#EF4444', fontWeight: 800, fontSize: 11,
                        }}>
                          <AlertTriangle size={16} /> CRÍTICO: 24h sem resposta
                        </div>
                      </>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 0', opacity: 0.3 }}>
                        <Inbox size={40} color={COLORS.white} />
                        <div style={{ color: COLORS.white, fontSize: 13, marginTop: 12, fontWeight: 600 }}>
                          {seller.leads === 0 ? 'Sem leads' : `${seller.leads} leads`}
                        </div>
                      </div>
                    )}
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>

        {/* Floating Stats Badges */}
        <div style={{
          position: 'absolute', right: 80, top: 180,
          transform: `translate3d(0, 0, 100px) scale(${interpolate(frame, [80, 100], [0, 1], { extrapolateRight: 'clamp' })})`,
          opacity: interpolate(frame, [80, 100], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <FloatingElement amplitude={5} speed={0.025} phase={20}>
            <GlassCard borderColor="rgba(239, 68, 68, 0.2)" style={{ padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <TrendingDown size={20} color="#EF4444" />
              <div>
                <div style={{ color: '#EF4444', fontSize: 18, fontWeight: 900 }}>-87%</div>
                <div style={{ color: COLORS.whiteUltraDim, fontSize: 9, fontWeight: 600, textTransform: 'uppercase' }}>Taxa de Resposta</div>
              </div>
            </GlassCard>
          </FloatingElement>
        </div>

        <div style={{
          position: 'absolute', left: 80, top: 200,
          transform: `translate3d(0, 0, 90px) scale(${interpolate(frame, [90, 110], [0, 1], { extrapolateRight: 'clamp' })})`,
          opacity: interpolate(frame, [90, 110], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <FloatingElement amplitude={5} speed={0.02} phase={40}>
            <GlassCard borderColor="rgba(239, 68, 68, 0.2)" style={{ padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Clock size={20} color="#EF4444" />
              <div>
                <div style={{ color: '#EF4444', fontSize: 18, fontWeight: 900 }}>6.2h</div>
                <div style={{ color: COLORS.whiteUltraDim, fontSize: 9, fontWeight: 600, textTransform: 'uppercase' }}>Tempo Médio</div>
              </div>
            </GlassCard>
          </FloatingElement>
        </div>

        {/* Footer */}
        <div style={{ position: 'absolute', bottom: 60, left: '50%', transform: 'translateX(-50%) translateZ(50px)', textAlign: 'center' }}>
          <KineticText text="Sua equipe briga por leads enquanto clientes esperam." fontSize={22} color={COLORS.whiteDim} delay={70} />
        </div>
      </CameraRig>

      <FlashBloom triggerFrame={40} duration={8} color={COLORS.redGlow} />
    </div>
  );
};
