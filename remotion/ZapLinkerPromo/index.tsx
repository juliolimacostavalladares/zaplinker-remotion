/**
 * ZapLinker Promo — Main Composition
 * Orchestrates all 10 scenes with overlapping transitions (60s @ 30fps)
 */
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SCENES, COLORS, TOTAL_DURATION } from './constants';

// Scenes
import { Scene01_TrafficHook } from './Scene01_TrafficHook';
import { Scene02_BottleneckPain } from './Scene02_BottleneckPain';
import { Scene03_BrandReveal } from './Scene03_BrandReveal';
import { Scene04_Onboarding } from './Scene04_Onboarding';
import { Scene05_RoundRobin } from './Scene05_RoundRobin';
import { Scene06_AIGemini } from './Scene06_AIGemini';
import { Scene07_LinkInBio } from './Scene07_LinkInBio';
import { Scene08_Analytics } from './Scene08_Analytics';
import { Scene09_SellingPromise } from './Scene09_SellingPromise';
import { Scene10_CTA } from './Scene10_CTA';

export const ZapLinkerPromo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: COLORS.bgDeep,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Cena 1: O Gancho do Tráfego Pago (0-5s) */}
      <Sequence
        from={SCENES.trafficHook.start}
        durationInFrames={SCENES.trafficHook.duration}
        name="01-TrafficHook"
      >
        <AbsoluteFill>
          <Scene01_TrafficHook />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 2: A Dor do Gargalo (5-10s) */}
      <Sequence
        from={SCENES.bottleneckPain.start}
        durationInFrames={SCENES.bottleneckPain.duration}
        name="02-BottleneckPain"
      >
        <AbsoluteFill>
          <Scene02_BottleneckPain />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 3: Apresentação ZapLinker (10-15s) */}
      <Sequence
        from={SCENES.brandReveal.start}
        durationInFrames={SCENES.brandReveal.duration}
        name="03-BrandReveal"
      >
        <AbsoluteFill>
          <Scene03_BrandReveal />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 4: Onboarding (15-20s) */}
      <Sequence
        from={SCENES.onboarding.start}
        durationInFrames={SCENES.onboarding.duration}
        name="04-Onboarding"
      >
        <AbsoluteFill>
          <Scene04_Onboarding />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 5: Round-Robin (20-28s) */}
      <Sequence
        from={SCENES.roundRobin.start}
        durationInFrames={SCENES.roundRobin.duration}
        name="05-RoundRobin"
      >
        <AbsoluteFill>
          <Scene05_RoundRobin />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 6: IA Gemini (28-35s) */}
      <Sequence
        from={SCENES.aiGemini.start}
        durationInFrames={SCENES.aiGemini.duration}
        name="06-AIGemini"
      >
        <AbsoluteFill>
          <Scene06_AIGemini />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 7: Link-in-Bio (35-42s) */}
      <Sequence
        from={SCENES.linkInBio.start}
        durationInFrames={SCENES.linkInBio.duration}
        name="07-LinkInBio"
      >
        <AbsoluteFill>
          <Scene07_LinkInBio />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 8: Analytics (42-48s) */}
      <Sequence
        from={SCENES.analytics.start}
        durationInFrames={SCENES.analytics.duration}
        name="08-Analytics"
      >
        <AbsoluteFill>
          <Scene08_Analytics />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 9: Vender Dormindo (48-54s) */}
      <Sequence
        from={SCENES.sellingSleeping.start}
        durationInFrames={SCENES.sellingSleeping.duration}
        name="09-SellingPromise"
      >
        <AbsoluteFill>
          <Scene09_SellingPromise />
        </AbsoluteFill>
      </Sequence>

      {/* Cena 10: CTA (54-60s) */}
      <Sequence
        from={SCENES.cta.start}
        durationInFrames={SCENES.cta.duration}
        name="10-CTA"
      >
        <AbsoluteFill>
          <Scene10_CTA />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
