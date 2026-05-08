import React from 'react';
import { Composition } from 'remotion';
import AIVideoComposition from './new_video';
import { TOTAL_DURATION, FPS } from './ZapLinkerPromo/constants';

/**
 * Root composition orchestrating the new ZapLinker High-Fidelity Promo
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 🚀 NEW 3D PROMO - VERTICAL (9:16) */}
      <Composition
        id="AIVideoComposition"
        component={AIVideoComposition}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />

 </>
  );
};
