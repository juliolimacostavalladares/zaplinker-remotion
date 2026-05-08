import React from 'react';
import { Zap, ClipboardList, Link as LinkIcon, Users, Rocket, BarChart2, Check, Shield, Globe } from 'lucide-react';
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
  useStaggeredSprings,
  DynamicCounter,
} from './atoms';

const SETUP_STEPS = [
  { icon: <ClipboardList size={22} color={COLORS.white} />, label: 'Setup Instantâneo', time: '10s', done: true },
  { icon: <LinkIcon size={22} color={COLORS.white} />, label: 'Roteamento Inteligente', time: '20s', done: true },
  { icon: <Users size={22} color={COLORS.white} />, label: 'Equipe Conectada', time: '15s', done: true },
  { icon: <Rocket size={22} color={COLORS.white} />, label: 'Lançamento', time: 'Agora', done: false },
];

const DASHBOARD_METRICS = [
  { title: 'Taxa de Conversão', value: 87, suffix: '%', icon: <BarChart2 size={24} color={COLORS.neonGreen} />, color: COLORS.neonGreen },
  { title: 'Vendedores Online', value: 12, suffix: '', icon: <Users size={24} color={COLORS.purple} />, color: COLORS.purple },
  { title: 'Leads Hoje', value: 1450, suffix: '', icon: <Zap size={24} color={COLORS.blue} />, color: COLORS.blue },
];

export const Scene04_Onboarding: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entry & Exit
  const entryOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [150, 180], [1, 0], { extrapolateLeft: 'clamp' });

  // Camera
  const cameraRotateX = interpolate(frame, [0, 60], [10, 4], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });
  const cameraRotateY = interpolate(frame, [0, 60], [-12, -4], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });

  // Staggered Springs
  const stepSprings = useStaggeredSprings(SETUP_STEPS.length, 25, 8);
  const metricSprings = useStaggeredSprings(DASHBOARD_METRICS.length, 45, 12);

  // Organic Progress Bar
  const progress = interpolate(frame, [30, 140], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });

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
      <AmbientBackground color1={COLORS.neonGreen} color2={COLORS.blue} opacity={0.15} />

      <CameraRig rotateX={cameraRotateX} rotateY={cameraRotateY}>
        <div style={{ position: 'absolute', top: 60, left: '50%', transform: 'translateX(-50%) translateZ(60px)', textAlign: 'center', zIndex: 10 }}>
          <KineticText text="Infraestrutura de Elite" fontSize={56} delay={10} />
          <div style={{ marginTop: 12, color: COLORS.whiteDim, fontSize: 20, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', opacity: interpolate(frame, [40, 60], [0, 1]) }}>Pronto em Segundos. Zero Código.</div>
        </div>

        <div style={{ position: 'absolute', left: '50%', top: '55%', transform: 'translate(-50%, -50%)', display: 'flex', gap: 50, alignItems: 'center', transformStyle: 'preserve-3d' }}>
          
          {/* Left: Setup Card */}
          <div style={{ transform: `translate3d(0, 0, 40px) scale(${spring({ frame: frame - 20, fps, config: { damping: 14 } })})`, opacity: interpolate(frame, [20, 40], [0, 1]) }}>
            <GlassCard borderColor={COLORS.neonGreenDim} glowColor={`${COLORS.neonGreen}10`} style={{ width: 420, padding: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, transform: 'translateZ(20px)' }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: `linear-gradient(135deg, ${COLORS.neonGreen}, ${COLORS.purple})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px ${COLORS.neonGreenDim}` }}>
                  <Zap size={32} color="white" fill="white" />
                </div>
                <div>
                  <div style={{ color: COLORS.white, fontSize: 20, fontWeight: 800, fontFamily: 'Inter' }}>Configuração</div>
                  <div style={{ color: COLORS.neonGreen, fontSize: 13, fontWeight: 700, fontFamily: 'Inter' }}>Fast-Track Habilitado</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, transformStyle: 'preserve-3d' }}>
                {SETUP_STEPS.map((step, idx) => {
                  const stepDone = frame > 30 + idx * 25;
                  return (
                    <div key={idx} style={{ 
                      display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderRadius: 16, 
                      background: idx === 3 && frame > 110 ? `${COLORS.neonGreen}15` : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${idx === 3 && frame > 110 ? COLORS.neonGreenDim : 'rgba(255,255,255,0.06)'}`,
                      transform: `translate3d(${(1 - stepSprings[idx]) * 40}px, 0, 15px)`,
                      opacity: stepSprings[idx],
                    }}>
                      <div style={{ 
                        width: 40, height: 40, borderRadius: 10, background: 'rgba(255,255,255,0.05)', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'translateZ(10px)' 
                      }}>
                        {step.icon}
                      </div>
                      <div style={{ flex: 1, transform: 'translateZ(5px)' }}>
                        <div style={{ color: COLORS.white, fontSize: 15, fontWeight: 700 }}>{step.label}</div>
                        <div style={{ color: COLORS.whiteUltraDim, fontSize: 12 }}>{step.time}</div>
                      </div>
                      <div style={{ 
                        width: 32, height: 32, borderRadius: '50%', background: stepDone ? COLORS.neonGreen : 'rgba(255,255,255,0.05)',
                        border: `2px solid ${stepDone ? COLORS.neonGreen : COLORS.whiteUltraDim}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.4s'
                      }}>
                        {stepDone && <Check size={20} strokeWidth={4} color={COLORS.bgDeep} />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: 28, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.05)', overflow: 'hidden', transform: 'translateZ(20px)' }}>
                <div style={{ width: `${progress}%`, height: '100%', borderRadius: 5, background: `linear-gradient(90deg, ${COLORS.neonGreen}, ${COLORS.purple})`, boxShadow: `0 0 20px ${COLORS.neonGreenGlow}` }} />
              </div>
            </GlassCard>
          </div>

          {/* Right: Dashboard Preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, transformStyle: 'preserve-3d' }}>
            {DASHBOARD_METRICS.map((metric, idx) => (
              <div key={idx} style={{ 
                transform: `translate3d(0, 0, ${60 + idx * 20}px) scale(${metricSprings[idx]})`, 
                opacity: metricSprings[idx],
              }}>
                <FloatingElement amplitude={6} speed={0.03} phase={idx * 40}>
                  <GlassCard style={{ width: 300, padding: 28, display: 'flex', alignItems: 'center', gap: 24 }}>
                    <div style={{ 
                      width: 64, height: 64, borderRadius: 20, background: `${metric.color}15`, 
                      border: `2px solid ${metric.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transform: 'translateZ(20px)'
                    }}>
                      {metric.icon}
                    </div>
                    <div style={{ transform: 'translateZ(10px)' }}>
                      <div style={{ color: COLORS.whiteUltraDim, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 4 }}>{metric.title}</div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                        <DynamicCounter target={metric.value} suffix={metric.suffix} fontSize={42} color={metric.color} />
                      </div>
                    </div>
                  </GlassCard>
                </FloatingElement>
              </div>
            ))}
          </div>
        </div>
      </CameraRig>
    </div>
  );
};
