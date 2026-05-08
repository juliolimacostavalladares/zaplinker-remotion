import React from 'react';
import { Sparkles, Target, Send, Bot, Zap, Brain, MessageSquare, Cpu } from 'lucide-react';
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
  SmartphoneMockup,
  KineticText,
  FloatingElement,
  MagneticCursor,
  DynamicBlur,
} from './atoms';

const AI_MESSAGE = 'Olá João! Analisei seu perfil e vi que o plano Profissional é o ideal para triplicar suas vendas hoje. Posso liberar um bônus exclusivo para você agora?';

export const Scene06_AIGemini: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entry & Exit
  const entryOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [210, 240], [1, 0], { extrapolateLeft: 'clamp' });

  // Camera
  const cameraRotateY = interpolate(frame, [0, 240], [8, -8], { easing: Easing.inOut(Easing.sin) });
  const cameraRotateX = interpolate(frame, [0, 240], [4, -4], { easing: Easing.inOut(Easing.sin) });

  // Typing
  const typingStart = 70;
  const typingProgress = spring({
    frame: Math.max(0, frame - typingStart),
    fps,
    config: { damping: 18, mass: 1, stiffness: 80 },
  });
  const charsToShow = Math.floor(typingProgress * AI_MESSAGE.length);
  const visibleMessage = AI_MESSAGE.slice(0, charsToShow);

  // Springs
  const panelSpring = spring({ frame: frame - 15, fps, config: { damping: 14 } });
  const phoneSpring = spring({ frame: frame - 25, fps, config: { damping: 14 } });

  // Cursor
  const cursorX = interpolate(frame, [150, 210], [1200, 1050], { easing: Easing.out(Easing.quad) });
  const cursorY = interpolate(frame, [150, 210], [800, 580], { easing: Easing.out(Easing.quad) });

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
        <div style={{ position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) translateZ(60px)', textAlign: 'center', zIndex: 10 }}>
          <KineticText text="Inteligência Artificial Gemini" fontSize={52} delay={5} />
          <div style={{ marginTop: 12, color: COLORS.purple, fontWeight: 800, fontSize: 18, letterSpacing: 3, textTransform: 'uppercase', opacity: interpolate(frame, [40, 60], [0, 1]) }}>A Revolução do Atendimento</div>
        </div>

        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 80, transformStyle: 'preserve-3d' }}>
          
          {/* Left: AI Brain Panel */}
          <div style={{ transform: `translate3d(${(1 - panelSpring) * -200}px, 0, 40px)`, opacity: panelSpring, transformStyle: 'preserve-3d' }}>
            <FloatingElement amplitude={8} speed={0.03} phase={20}>
              <GlassCard borderColor={COLORS.purpleDim} glowColor={`${COLORS.purple}20`} style={{ width: 440, padding: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32, transform: 'translateZ(30px)' }}>
                  <div style={{ width: 64, height: 64, borderRadius: 18, background: `linear-gradient(135deg, #4285F4, #9b72cb)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 30px rgba(66, 133, 244, 0.4)` }}>
                    <Brain size={36} color="white" />
                  </div>
                  <div>
                    <div style={{ color: COLORS.white, fontSize: 20, fontWeight: 800 }}>IA Cerebro ZapLinker</div>
                    <div style={{ color: '#9b72cb', fontSize: 13, fontWeight: 700 }}>Processando Linguagem Natural</div>
                  </div>
                </div>

                <div style={{ transform: 'translateZ(20px)' }}>
                  <div style={{ padding: 24, borderRadius: 20, background: 'rgba(155, 114, 203, 0.06)', border: '1px solid rgba(155, 114, 203, 0.12)', marginBottom: 24 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <Cpu size={18} color="#9b72cb" />
                      <span style={{ color: COLORS.whiteUltraDim, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5 }}>Análise de Intenção</span>
                    </div>
                    <div style={{ color: COLORS.whiteDim, fontSize: 15, lineHeight: 1.6 }}>Identificado: "João Silva" demonstrou interesse em escalabilidade. Sugestão: Gatilho de Escassez + Bônus Profissional.</div>
                  </div>

                  <div style={{ padding: 24, borderRadius: 20, background: 'rgba(0, 230, 118, 0.04)', border: `1px solid ${COLORS.neonGreenDim}`, transform: 'translateZ(10px)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                      <Sparkles size={18} color={COLORS.neonGreen} />
                      <span style={{ color: COLORS.neonGreen, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.5 }}>Resposta Sugerida</span>
                    </div>
                    <div style={{ color: COLORS.white, fontSize: 15, lineHeight: 1.6, minHeight: 90 }}>
                      {visibleMessage}
                      <span style={{ opacity: Math.sin(frame * 0.4) > 0 ? 1 : 0, color: COLORS.neonGreen, marginLeft: 2, fontWeight: 900 }}>|</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </FloatingElement>
          </div>

          {/* Right: Phone Chat */}
          <div style={{ transform: `translate3d(${(1 - phoneSpring) * 200}px, 0, 70px) rotateY(${(1 - phoneSpring) * -20}deg)`, opacity: phoneSpring, transformStyle: 'preserve-3d' }}>
            <FloatingElement amplitude={10} speed={0.02} phase={50}>
              <SmartphoneMockup width={340} height={660} glowColor={`${COLORS.neonGreen}25`}>
                <div style={{ width: '100%', height: '100%', background: '#0b141a', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ background: '#075E54', padding: '48px 20px 16px', display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', background: `linear-gradient(135deg, ${COLORS.neonGreen}, ${COLORS.blue})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 900, color: 'white' }}>J</div>
                    <div>
                      <div style={{ color: COLORS.white, fontSize: 16, fontWeight: 700 }}>João Silva</div>
                      <div style={{ color: '#a8d8c8', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00E676' }} /> online</div>
                    </div>
                  </div>

                  <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <div style={{ transform: `translateX(${interpolate(frame, [40, 65], [-50, 0], { extrapolateRight: 'clamp' })}px)`, opacity: interpolate(frame, [40, 65], [0, 1]) }}>
                      <div style={{ background: '#1f2c34', padding: '12px 20px', borderRadius: '0 20px 20px 20px', maxWidth: '85%' }}>
                        <div style={{ color: COLORS.white, fontSize: 14, lineHeight: 1.5 }}>Quero saber mais sobre o plano!</div>
                        <div style={{ textAlign: 'right', marginTop: 4, color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>14:31</div>
                      </div>
                    </div>

                    {frame > typingStart + 30 && (
                      <div style={{ alignSelf: 'flex-end', width: '90%', opacity: interpolate(frame, [typingStart + 30, typingStart + 50], [0, 1]), transform: `translateY(${interpolate(frame, [typingStart + 30, typingStart + 50], [20, 0])}px)` }}>
                        <div style={{ background: '#005C4B', padding: '14px 20px', borderRadius: '20px 0 20px 20px', position: 'relative' }}>
                          <div style={{ color: COLORS.white, fontSize: 14, lineHeight: 1.5 }}>{visibleMessage}</div>
                          <div style={{ textAlign: 'right', marginTop: 4, color: 'rgba(255,255,255,0.4)', fontSize: 10 }}>14:32 ✓✓</div>
                          <div style={{ position: 'absolute', top: -15, right: 0, background: COLORS.purple, color: 'white', fontSize: 9, fontWeight: 900, padding: '2px 8px', borderRadius: 4, textTransform: 'uppercase' }}>IA Gemini</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div style={{ padding: 16, background: '#1f2c34', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ flex: 1, height: 48, borderRadius: 24, background: '#2a3942', padding: '0 20px', display: 'flex', alignItems: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Mensagem...</div>
                    <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#00a884', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
                      <Send size={20} color="white" />
                    </div>
                  </div>
                </div>
              </SmartphoneMockup>
            </FloatingElement>
          </div>
        </div>

        {frame > 120 && <MagneticCursor x={cursorX} y={cursorY} translateZ={150} />}

        <div style={{ position: 'absolute', bottom: 80, left: '50%', transform: `translateX(-50%) translate3d(0, 0, 100px) scale(${interpolate(frame, [160, 180], [0, 1], { extrapolateRight: 'clamp' })})`, opacity: interpolate(frame, [160, 180], [0, 1]) }}>
          <GlassCard borderColor={COLORS.neonGreenDim} style={{ padding: '16px 32px', display: 'flex', alignItems: 'center', gap: 16 }}>
            <Target size={28} color={COLORS.neonGreen} />
            <span style={{ color: COLORS.neonGreen, fontWeight: 900, fontSize: 20, letterSpacing: 2, textTransform: 'uppercase' }}>Taxa de Conversão +300%</span>
          </GlassCard>
        </div>
      </CameraRig>
    </div>
  );
};
