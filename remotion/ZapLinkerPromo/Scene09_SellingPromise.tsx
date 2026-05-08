import React from 'react';
import { Link as LinkIcon, BarChart2, Bot, RefreshCw, Smartphone, MessageCircle, Rocket, Moon, Zap, Clock, Shield, Check } from 'lucide-react';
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
  NeonText,
  FloatingElement,
  useStaggeredSprings,
} from './atoms';

const FEATURES = [
  { icon: <LinkIcon size={24} color={COLORS.neonGreen} />, title: 'Links Inteligentes', desc: 'Roteamento automático', color: COLORS.neonGreen },
  { icon: <BarChart2 size={24} color={COLORS.purple} />, title: 'Analytics Avançado', desc: 'Métricas em tempo real', color: COLORS.purple },
  { icon: <Bot size={24} color={COLORS.blue} />, title: 'IA Gemini', desc: 'Respostas automáticas', color: COLORS.blue },
  { icon: <RefreshCw size={24} color={COLORS.neonGreen} />, title: 'Round-Robin', desc: 'Distribuição equilibrada', color: COLORS.neonGreen },
  { icon: <Smartphone size={24} color={COLORS.purple} />, title: 'Bio Premium', desc: 'Página de links nativa', color: COLORS.purple },
  { icon: <Shield size={24} color={COLORS.blue} />, title: 'Anti-Fraude', desc: 'Proteção avançada', color: COLORS.blue },
];

const AUTOMATION_ITEMS = [
  { label: 'Respostas Automáticas', status: 'on' },
  { label: 'Distribuição Round-Robin', status: 'on' },
  { label: 'Relatórios Diários', status: 'on' },
  { label: 'Notificações Push', status: 'on' },
];

export const Scene09_SellingPromise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [180, 210], [1, 0], { extrapolateLeft: 'clamp' });

  const cameraRotateY = interpolate(frame, [0, 210], [-4, 4], { easing: Easing.inOut(Easing.sin) });
  const cameraRotateX = interpolate(frame, [0, 210], [3, -1], { easing: Easing.inOut(Easing.sin) });

  const featureSprings = useStaggeredSprings(FEATURES.length, 20, 8);
  const autoSprings = useStaggeredSprings(AUTOMATION_ITEMS.length, 80, 10);

  const isActivated = frame > 100;
  const activationSpring = spring({ frame: frame - 100, fps, config: { damping: 12 } });

  return (
    <div style={{ width: '100%', height: '100%', background: COLORS.bgDeep, position: 'relative', opacity: entryOpacity * exitOpacity, transformStyle: 'preserve-3d' }}>
      <AmbientBackground color1={COLORS.neonGreen} color2={COLORS.purple} opacity={0.15} />

      <CameraRig rotateY={cameraRotateY} rotateX={cameraRotateX}>
        {/* Title */}
        <div style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) translateZ(60px)', textAlign: 'center', zIndex: 10 }}>
          <KineticText text="Venda no Automático" fontSize={56} delay={5} />
          <div style={{
            opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' }),
            marginTop: 10, color: COLORS.neonGreen, fontWeight: 800, fontSize: 16, letterSpacing: 2, textTransform: 'uppercase'
          }}>
            24 horas por dia, 7 dias por semana
          </div>
        </div>

        {/* Feature Grid - Left side */}
        <div style={{
          position: 'absolute', left: 60, top: 220,
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16,
          transformStyle: 'preserve-3d',
        }}>
          {FEATURES.map((feature, idx) => (
            <div key={idx} style={{
              transform: `translate3d(0, 0, ${30 + idx * 8}px) scale(${featureSprings[idx]})`,
              opacity: featureSprings[idx],
            }}>
              <GlassCard borderColor={`${feature.color}15`} style={{ width: 220, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: `${feature.color}12`, border: `1px solid ${feature.color}20`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  {feature.icon}
                </div>
                <div>
                  <div style={{ color: COLORS.white, fontSize: 13, fontWeight: 800 }}>{feature.title}</div>
                  <div style={{ color: COLORS.whiteUltraDim, fontSize: 10, fontWeight: 500 }}>{feature.desc}</div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* Automation Panel - Right side */}
        <div style={{
          position: 'absolute', right: 60, top: 220,
          transform: `translate3d(0, 0, 50px) scale(${spring({ frame: frame - 40, fps, config: { damping: 14 } })})`,
          opacity: spring({ frame: frame - 40, fps, config: { damping: 14 } }),
        }}>
          <GlassCard borderColor={COLORS.neonGreenDim} glowColor={`${COLORS.neonGreen}08`} style={{ width: 380, padding: 0, overflow: 'hidden' }}>
            {/* Panel Header */}
            <div style={{
              padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 14,
                  background: isActivated ? `linear-gradient(135deg, ${COLORS.neonGreen}, ${COLORS.purple})` : 'rgba(255,255,255,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: isActivated ? `0 0 30px ${COLORS.neonGreenDim}` : 'none',
                  transition: 'all 0.5s',
                }}>
                  {isActivated ? <Rocket size={24} color="white" /> : <Moon size={24} color="rgba(255,255,255,0.3)" />}
                </div>
                <div>
                  <div style={{ color: COLORS.white, fontSize: 16, fontWeight: 800, fontFamily: 'Inter' }}>Motor de Automação</div>
                  <div style={{ color: isActivated ? COLORS.neonGreen : COLORS.whiteUltraDim, fontSize: 12, fontWeight: 700 }}>
                    {isActivated ? 'Ativo' : 'Configurando...'}
                  </div>
                </div>
              </div>

              {/* Toggle */}
              <div style={{
                width: 52, height: 28, borderRadius: 14,
                background: isActivated ? COLORS.neonGreen : 'rgba(255,255,255,0.1)',
                padding: 3, transition: 'all 0.4s', cursor: 'pointer',
              }}>
                <div style={{
                  width: 22, height: 22, borderRadius: '50%', background: 'white',
                  transform: `translateX(${isActivated ? 24 : 0}px)`,
                  transition: 'all 0.4s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                }} />
              </div>
            </div>

            {/* Automation Items */}
            <div style={{ padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {AUTOMATION_ITEMS.map((item, idx) => (
                <div key={idx} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                  borderRadius: 12, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)',
                  opacity: autoSprings[idx], transform: `translateX(${(1 - autoSprings[idx]) * 20}px)`,
                }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: 6,
                    background: isActivated ? `${COLORS.neonGreen}20` : 'rgba(255,255,255,0.05)',
                    border: `1.5px solid ${isActivated ? COLORS.neonGreen : 'rgba(255,255,255,0.1)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.4s',
                  }}>
                    {isActivated && <Check size={14} strokeWidth={3} color={COLORS.neonGreen} />}
                  </div>
                  <div style={{ color: COLORS.white, fontSize: 14, fontWeight: 600, flex: 1 }}>{item.label}</div>
                  <div style={{
                    padding: '3px 10px', borderRadius: 6,
                    background: isActivated ? `${COLORS.neonGreen}10` : 'rgba(255,255,255,0.03)',
                    color: isActivated ? COLORS.neonGreen : COLORS.whiteUltraDim,
                    fontSize: 10, fontWeight: 800, textTransform: 'uppercase',
                  }}>
                    {isActivated ? 'Ativo' : 'Off'}
                  </div>
                </div>
              ))}

              {/* Status Bar */}
              {isActivated && (
                <div style={{
                  marginTop: 8, padding: '12px 16px', borderRadius: 12,
                  background: `${COLORS.neonGreen}08`, border: `1px solid ${COLORS.neonGreen}15`,
                  display: 'flex', alignItems: 'center', gap: 10,
                  opacity: activationSpring, transform: `translateY(${(1 - activationSpring) * 10}px)`,
                }}>
                  <Clock size={16} color={COLORS.neonGreen} />
                  <div style={{ color: COLORS.neonGreen, fontSize: 13, fontWeight: 700, flex: 1 }}>Sistema operando 24/7</div>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: COLORS.neonGreen, boxShadow: `0 0 8px ${COLORS.neonGreen}`,
                  }} />
                </div>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Footer */}
        <div style={{ position: 'absolute', bottom: 50, left: '50%', transform: 'translateX(-50%) translateZ(50px)', textAlign: 'center' }}>
          <KineticText text="Venda enquanto descansa. A ZapLinker trabalha por você." fontSize={22} color={COLORS.whiteDim} delay={100} />
        </div>
      </CameraRig>
    </div>
  );
};
