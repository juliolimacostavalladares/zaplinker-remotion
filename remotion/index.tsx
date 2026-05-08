import { Composition, registerRoot } from 'remotion';
import './style.css';
import AIVideoComposition from './new_video';
import { TOTAL_DURATION, FPS } from './ZapLinkerPromo/constants';

const RemotionRoot = () => {
  return (
    <>
      {/* ===== ZapLinker Promo — 60s Commercial (16:9) ===== */}
      <Composition
        id="AIVideoComposition"
        component={AIVideoComposition}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
      />

      {/* ===== Promo — Instagram Reels (9:16, 60s) ===== */}
     
    </>
  );
};

registerRoot(RemotionRoot);
