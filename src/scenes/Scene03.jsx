import { useEffect, useRef, useState } from 'react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { useAudio } from '../components/AudioManager.jsx';
import { MagicFlower } from '../components/MagicFlower.jsx';
import { RoseRain } from '../components/RoseRain.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, Hint, SceneTitle } from '../components/ui.jsx';

/** SCENE 03 — Magical Flower Rain */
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
    <div className="scene-inner scene-03">
      <RoseRain count={32} />
      <FloatingDecor seed={29} density={0.8} />
      <Eyebrow>{cfg.messages.flowerRainEyebrow}</Eyebrow>
      <SceneTitle>{cfg.messages.flowerRain}</SceneTitle>
      <MagicFlower bloomed={bloomed} onBloom={bloom} size="medium" />
      <Hint>{bloomed ? 'Beautiful…' : cfg.messages.flowerRainHint}</Hint>
    </div>
  );
}

export default Scene03;
