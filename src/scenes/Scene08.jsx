import { useEffect, useRef, useState } from 'react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { useAudio } from '../components/AudioManager.jsx';
import { MagicFlower } from '../components/MagicFlower.jsx';
import { CelebrationCanvas } from '../components/Fireworks.jsx';
import { FloatingDecor, PetalRain } from '../components/Decorations.jsx';
import { Eyebrow, Hint, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 08 — Magical Blooming Flower */
export function Scene08({ onNext }) {
  const [bloomed, setBloomed] = useState(false);
  const [burst, setBurst] = useState(0);
  const timer = useRef(null);
  const { playSound } = useAudio();

  useEffect(() => () => clearTimeout(timer.current), []);

  const bloom = () => {
    if (bloomed) return;
    setBloomed(true);
    playSound('bloom');
    setTimeout(() => { setBurst(1); playSound('sparkle'); }, 650);
  };

  return (
    <div className="scene-inner scene-08">
      <PetalRain count={14} seed={67} />
      <FloatingDecor seed={61} density={0.9} />
      <CelebrationCanvas burst={burst} mode="confetti" />
      <Eyebrow>{cfg.messages.bloomEyebrow}</Eyebrow>
      <SceneTitle>{cfg.messages.bloom}</SceneTitle>
      <MagicFlower bloomed={bloomed} onBloom={bloom} size="large" />
      {bloomed ? (
        <PrimaryButton onClick={onNext}>{cfg.buttons.continue}</PrimaryButton>
      ) : (
        <Hint>{cfg.messages.bloomHint}</Hint>
      )}
    </div>
  );
}

export default Scene08;
