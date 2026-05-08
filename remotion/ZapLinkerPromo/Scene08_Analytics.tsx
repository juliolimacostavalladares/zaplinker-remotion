import React from 'react';
import { MousePointerClick, TrendingUp, Users, CircleDollarSign, Trophy, BarChart2, ArrowUpRight } from 'lucide-react';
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
  DynamicCounter,
  FloatingElement,
  useStaggeredSprings,
} from './atoms';

const METRICS = [
  { label: 'Cliques Hoje', value: 15247, suffix: '', color: COLORS.neonGreen, icon: <MousePointerClick size={20} />, change: '+23%' },
  { label: 'Taxa Conversão', value: 84, suffix: '%', color: COLORS.purple, icon: <TrendingUp size={20} />, change: '+12%' },
  { label: 'Leads Ativos', value: 3892, suffix: '', color: COLORS.blue, icon: <Users size={20} />, change: '+47%' },
  { label: 'Receita Mensal', value: 47500, suffix: '', color: COLORS.neonGreen, icon: <CircleDollarSign size={20} />, change: '+31%' },
];

const SELLER_RANKING = [
  { name: 'Ana Silva', score: 94, revenue: 'R$ 18.400', avatar: 'AS', color: COLORS.neonGreen },
  { name: 'Carlos M.', score: 87, revenue: 'R$ 14.200', avatar: 'CM', color: COLORS.purple },
  { name: 'Julia R.', score: 82, revenue: 'R$ 11.800', avatar: 'JR', color: COLORS.blue },
];

const generateChartPoints = (count: number, maxY: number, seed: number) => {
  const points: number[] = [];
  let y = maxY * 0.3;
  for (let i = 0; i < count; i++) {
    y += (Math.sin(i * 0.5 + seed) * maxY * 0.15) + (maxY * 0.02);
    y = Math.max(maxY * 0.1, Math.min(maxY * 0.9, y));
    points.push(y);
  }
  return points;
};

const chartGreen = generateChartPoints(20, 120, 0);

export const Scene08_Analytics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [210, 240], [1, 0], { extrapolateLeft: 'clamp' });

  const cameraRotateX = interpolate(frame, [0, 60], [6, 2], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });
  const cameraRotateY = interpolate(frame, [0, 240], [-4, 4], { easing: Easing.inOut(Easing.sin) });
  const cameraZ = interpolate(frame, [0, 60], [200, 0], { easing: Easing.out(Easing.quad), extrapolateRight: 'clamp' });

  const metricSprings = useStaggeredSprings(METRICS.length, 30, 8);
  const sellerSprings = useStaggeredSprings(SELLER_RANKING.length, 60, 10);

  const chartProgress = interpolate(frame, [30, 140], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });

  const createPath = (points: number[], progress: number, chartWidth: number, chartHeight: number) => {
    const visibleCount = Math.floor(points.length * progress);
    if (visibleCount < 2) return '';
    const stepX = chartWidth / (points.length - 1);
    let d = `M 0 ${chartHeight - points[0]}`;
    for (let i = 1; i < visibleCount; i++) {
      const x = i * stepX;
      const y = chartHeight - points[i];
      const prevX = (i - 1) * stepX;
      const prevY = chartHeight - points[i - 1];
      const cpX1 = prevX + stepX * 0.4;
      const cpX2 = x - stepX * 0.4;
      d += ` C ${cpX1} ${prevY} ${cpX2} ${y} ${x} ${y}`;
    }
    return d;
  };

  const chartW = 420;
  const chartH = 120;

  return (
    <div style={{ width: '100%', height: '100%', background: COLORS.bgDeep, position: 'relative', opacity: entryOpacity * exitOpacity, transformStyle: 'preserve-3d' }}>
      <AmbientBackground color1={COLORS.neonGreen} color2={COLORS.purple} opacity={0.12} />

      <CameraRig rotateX={cameraRotateX} rotateY={cameraRotateY} translateZ={cameraZ}>
        {/* Title */}
        <div style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) translateZ(60px)', textAlign: 'center', zIndex: 10 }}>
          <KineticText text="Dashboard em Tempo Real" fontSize={52} delay={5} />
        </div>

        {/* Metric Cards Row */}
        <div style={{
          position: 'absolute', top: 170, left: '50%',
          transform: 'translate(-50%, 0) translateZ(30px)',
          display: 'flex', gap: 20, transformStyle: 'preserve-3d',
        }}>
          {METRICS.map((metric, idx) => (
            <div key={idx} style={{
              transform: `translate3d(0, 0, ${20 + idx * 10}px) scale(${metricSprings[idx]})`,
              opacity: metricSprings[idx],
            }}>
              <GlassCard borderColor={`${metric.color}20`} style={{ width: 200, padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '18px 18px 14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: `${metric.color}12`, border: `1px solid ${metric.color}20`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: metric.color,
                    }}>
                      {metric.icon}
                    </div>
                    <div style={{
                      padding: '3px 8px', borderRadius: 6,
                      background: `${COLORS.neonGreen}10`, color: COLORS.neonGreen,
                      fontSize: 10, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 2,
                    }}>
                      <ArrowUpRight size={10} /> {metric.change}
                    </div>
                  </div>
                  <DynamicCounter target={metric.value} suffix={metric.suffix} fontSize={32} color={metric.color} delay={25 + idx * 8} />
                  <div style={{ color: COLORS.whiteUltraDim, fontSize: 11, fontWeight: 600, marginTop: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>{metric.label}</div>
                </div>
                {/* Mini sparkline bar */}
                <div style={{ height: 4, background: `${metric.color}08` }}>
                  <div style={{
                    width: `${interpolate(frame, [30 + idx * 8, 100 + idx * 8], [0, 100], { extrapolateRight: 'clamp' })}%`,
                    height: '100%', background: `linear-gradient(90deg, ${metric.color}40, ${metric.color})`,
                  }} />
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        {/* Main Chart Card */}
        <div style={{
          position: 'absolute', left: 80, top: 420,
          transform: `translate3d(0, 0, 40px) scale(${spring({ frame: frame - 35, fps, config: { damping: 14 } })})`,
          opacity: spring({ frame: frame - 35, fps, config: { damping: 14 } }),
        }}>
          <GlassCard style={{ width: chartW + 56, padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <div>
                <div style={{ color: COLORS.white, fontSize: 16, fontWeight: 800, fontFamily: 'Inter' }}>Performance Geral</div>
                <div style={{ color: COLORS.whiteUltraDim, fontSize: 11, fontWeight: 500 }}>Últimos 30 dias</div>
              </div>
              <div style={{
                padding: '6px 14px', borderRadius: 8, background: `${COLORS.neonGreen}10`,
                border: `1px solid ${COLORS.neonGreen}20`, color: COLORS.neonGreen,
                fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 4,
              }}>
                <TrendingUp size={14} /> +47%
              </div>
            </div>

            <svg width={chartW} height={chartH} style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={COLORS.neonGreen} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={COLORS.neonGreen} stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[0, 1, 2, 3].map(i => (
                <line key={i} x1="0" y1={i * (chartH / 3)} x2={chartW} y2={i * (chartH / 3)} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              ))}
              {/* Area fill */}
              {chartProgress > 0.1 && (
                <path
                  d={`${createPath(chartGreen, chartProgress, chartW, chartH)} L ${Math.floor(chartGreen.length * chartProgress - 1) * (chartW / (chartGreen.length - 1))} ${chartH} L 0 ${chartH} Z`}
                  fill="url(#chartFill)"
                />
              )}
              {/* Line */}
              <path d={createPath(chartGreen, chartProgress, chartW, chartH)} fill="none" stroke={COLORS.neonGreen} strokeWidth="3" strokeLinecap="round" />
              {/* Dot at end */}
              {chartProgress > 0.1 && (() => {
                const idx = Math.max(0, Math.floor(chartGreen.length * chartProgress) - 1);
                const cx = idx * (chartW / (chartGreen.length - 1));
                const cy = chartH - chartGreen[idx];
                return (
                  <>
                    <circle cx={cx} cy={cy} r="6" fill={COLORS.neonGreen} opacity="0.3" />
                    <circle cx={cx} cy={cy} r="4" fill={COLORS.neonGreen} />
                  </>
                );
              })()}
            </svg>
          </GlassCard>
        </div>

        {/* Seller Ranking Card */}
        <div style={{
          position: 'absolute', right: 80, top: 420,
          transform: `translate3d(0, 0, 60px) scale(${spring({ frame: frame - 50, fps, config: { damping: 14 } })})`,
          opacity: spring({ frame: frame - 50, fps, config: { damping: 14 } }),
        }}>
          <GlassCard style={{ width: 340, padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '20px 22px 14px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Trophy size={20} color={COLORS.neonGreen} />
                <div style={{ color: COLORS.white, fontSize: 16, fontWeight: 800, fontFamily: 'Inter' }}>Ranking de Vendedores</div>
              </div>
            </div>

            <div style={{ padding: '14px 22px 22px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {SELLER_RANKING.map((seller, idx) => (
                <div key={idx} style={{
                  display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px',
                  borderRadius: 14, background: idx === 0 ? `${seller.color}08` : 'rgba(255,255,255,0.02)',
                  border: idx === 0 ? `1px solid ${seller.color}15` : '1px solid transparent',
                  opacity: sellerSprings[idx], transform: `translateX(${(1 - sellerSprings[idx]) * 30}px)`,
                }}>
                  {/* Position */}
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: idx === 0 ? `${seller.color}20` : 'rgba(255,255,255,0.05)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: idx === 0 ? seller.color : COLORS.whiteUltraDim,
                    fontSize: 13, fontWeight: 900,
                  }}>
                    {idx + 1}
                  </div>

                  {/* Avatar */}
                  <div style={{
                    width: 40, height: 40, borderRadius: 12,
                    background: `${seller.color}15`, border: `1px solid ${seller.color}25`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: seller.color, fontSize: 13, fontWeight: 900, fontFamily: 'Inter',
                  }}>
                    {seller.avatar}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ color: COLORS.white, fontSize: 14, fontWeight: 700 }}>{seller.name}</div>
                    <div style={{ color: COLORS.whiteUltraDim, fontSize: 10, fontWeight: 600 }}>{seller.revenue}</div>
                  </div>

                  {/* Score */}
                  <div style={{
                    padding: '4px 10px', borderRadius: 8,
                    background: `${seller.color}10`, color: seller.color,
                    fontSize: 14, fontWeight: 900,
                  }}>
                    {seller.score}%
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Footer */}
        <div style={{ position: 'absolute', bottom: 50, left: '50%', transform: 'translateX(-50%) translateZ(50px)', textAlign: 'center' }}>
          <KineticText text="Métricas que Guiam Decisões." fontSize={24} color={COLORS.whiteDim} delay={80} />
        </div>
      </CameraRig>
    </div>
  );
};
