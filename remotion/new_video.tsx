import React from 'react';
import { Sequence, AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 80 } });
  const titleY = interpolate(titleOpacity, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        opacity: titleOpacity, 
        transform: `translateY(${titleY}px)`,
        fontFamily: 'Inter, sans-serif',
        fontSize: '72px',
        fontWeight: 700,
        color: '#1a1a1a',
        textAlign: 'center',
        maxWidth: '80%'
      }}>
        AI is reshaping how we work.
      </div>
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 80 } });
  const titleY = interpolate(titleOpacity, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        opacity: titleOpacity, 
        transform: `translateY(${titleY}px)`,
        fontFamily: 'Inter, sans-serif',
        fontSize: '72px',
        fontWeight: 700,
        color: '#1a1a1a',
        textAlign: 'center',
        maxWidth: '80%'
      }}>
        Anthropic builds AI that is safe and beneficial.
      </div>
    </AbsoluteFill>
  );
};

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 80 } });
  const titleY = interpolate(titleOpacity, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        opacity: titleOpacity, 
        transform: `translateY(${titleY}px)`,
        fontFamily: 'Inter, sans-serif',
        fontSize: '72px',
        fontWeight: 700,
        color: '#1a1a1a',
        textAlign: 'center',
        maxWidth: '80%'
      }}>
        Built to scale across every use case.
      </div>
    </AbsoluteFill>
  );
};

const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 80 } });
  const titleY = interpolate(titleOpacity, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        opacity: titleOpacity, 
        transform: `translateY(${titleY}px)`,
        fontFamily: 'Inter, sans-serif',
        fontSize: '72px',
        fontWeight: 700,
        color: '#1a1a1a',
        textAlign: 'center',
        maxWidth: '80%'
      }}>
        Deployed across continents.
      </div>
    </AbsoluteFill>
  );
};

const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 80 } });
  const titleY = interpolate(titleOpacity, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ 
        opacity: titleOpacity, 
        transform: `translateY(${titleY}px)`,
        fontFamily: 'Inter, sans-serif',
        fontSize: '72px',
        fontWeight: 700,
        color: '#1a1a1a',
        textAlign: 'center',
        maxWidth: '80%'
      }}>
        Constitutional AI with enterprise-grade safety.
      </div>
    </AbsoluteFill>
  );
};

const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 80 } });
  const titleY = interpolate(titleOpacity, [0, 1], [50, 0]);

  const ctaOpacity = spring({ frame: frame - 25, fps, config: { damping: 20, stiffness: 80 } });
  const ctaScale = interpolate(ctaOpacity, [0, 1], [0.8, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '40px' }}>
      <div style={{ 
        opacity: titleOpacity, 
        transform: `translateY(${titleY}px)`,
        fontFamily: 'Inter, sans-serif',
        fontSize: '72px',
        fontWeight: 700,
        color: '#1a1a1a',
        textAlign: 'center',
        maxWidth: '80%'
      }}>
        Visit anthropic.com to get started.
      </div>
      <div style={{
        opacity: ctaOpacity,
        transform: `scale(${ctaScale})`,
        fontFamily: 'Open Sans, sans-serif',
        fontSize: '32px',
        fontWeight: 600,
        color: '#d97757',
        textAlign: 'center'
      }}>
        Get Started Today
      </div>
    </AbsoluteFill>
  );
};

const AIVideoComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#ffffff' }}>
      <Sequence from={0} durationInFrames={150}>
        <Scene1 />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <Scene2 />
      </Sequence>
      <Sequence from={300} durationInFrames={150}>
        <Scene3 />
      </Sequence>
      <Sequence from={450} durationInFrames={150}>
        <Scene4 />
      </Sequence>
      <Sequence from={600} durationInFrames={150}>
        <Scene5 />
      </Sequence>
      <Sequence from={750} durationInFrames={150}>
        <Scene6 />
      </Sequence>
    </AbsoluteFill>
  );
};

export default AIVideoComposition;