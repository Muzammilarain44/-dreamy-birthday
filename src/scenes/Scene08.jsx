import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flower2 } from 'lucide-react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { CelebrationCanvas } from '../components/Fireworks.jsx';
import { FloatingDecor, PetalRain } from '../components/Decorations.jsx';
import { Eyebrow, Hint, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 08 — Magical Blooming Flower (image-first) */
export function Scene08({ onNext }) {
  const [bloomed, setBloomed] = useState(false);
  const [burst, setBurst] = useState(0);
  const { playSound } = useAudio();

  const bloom = () => {
    if (bloomed) return;
    setBloomed(true);
    playSound('bloom');
    setTimeout(() => { setBurst(1); playSound('sparkle'); }, 650);
  };

  return (
    <div className="scene-inner scene-08 scene-image-first scene-tappable" onClick={bloom}>
      <SceneBackground src={cfg.backgrounds.scene08} />
      <PetalRain count={14} seed={67} />
      <FloatingDecor seed={61} density={0.9} />
      <CelebrationCanvas burst={burst} mode="confetti" />
      <div className="scene-head">
        <Eyebrow>{cfg.messages.bloomEyebrow}</Eyebrow>
        <SceneTitle>{cfg.messages.bloom}</SceneTitle>
      </div>
      <div className="scene-foot">
        {bloomed ? (
          <PrimaryButton onClick={onNext}>{cfg.buttons.continue}</PrimaryButton>
        ) : (
          <>
            <motion.button
              type="button"
              className="glow-flower-btn"
              onClick={bloom}
              aria-label="Tap to make the flower bloom"
              
              whileTap={{ scale: 0.92 }}
            >
              <Flower2 size={40} />
            </motion.button>
            <Hint>{cfg.messages.bloomHint}</Hint>
          </>
        )}
      </div>
    </div>
  );
}

export default Scene08;
