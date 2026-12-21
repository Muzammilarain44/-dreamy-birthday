import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flower2 } from 'lucide-react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { RoseRain } from '../components/RoseRain.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, Hint, SceneTitle } from '../components/ui.jsx';

/** SCENE 03 — Magical Flower Rain (image-first) */
export function Scene03({ onNext }) {
  const [bloomed, setBloomed] = useState(false);
  const timer = useRef(null);
  const { playSound } = useAudio();

  useEffect(() => () => clearTimeout(timer.current), []);

  const bloom = () => {
    if (bloomed) return;
    setBloomed(true);
    playSound('bloom');
    setTimeout(() => playSound('sparkle'), 500);
    timer.current = setTimeout(onNext, 2100);
  };

  return (
    <div className="scene-inner scene-03 scene-image-first scene-tappable" onClick={bloom}>
      <SceneBackground src={cfg.backgrounds.scene03} />
      <RoseRain count={32} />
      <FloatingDecor seed={29} density={0.8} />
      <div className="scene-head">
        <Eyebrow>{cfg.messages.flowerRainEyebrow}</Eyebrow>
        <SceneTitle>{cfg.messages.flowerRain}</SceneTitle>
      </div>
      <div className="scene-foot">
        <motion.button
          type="button"
          className={`glow-flower-btn ${bloomed ? 'is-bloomed' : ''}`}
          onClick={bloom}
          aria-label="Tap to make the flower bloom"
          animate={bloomed ? { scale: [1, 1.45, 1.2], rotate: [0, 24, 0] } : { scale: 1 }}
          transition={{ duration: 1.1 }}
          whileTap={{ scale: 0.92 }}
        >
          <Flower2 size={40} />
        </motion.button>
        <Hint>{bloomed ? 'Beautiful…' : cfg.messages.flowerRainHint}</Hint>
      </div>
    </div>
  );
}

export default Scene03;
