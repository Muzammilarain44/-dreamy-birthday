import { useEffect, useRef, useState } from 'react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { CelebrationCanvas } from '../components/Fireworks.jsx';
import { Balloons, FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 09 — Grand Celebration */
export function Scene09({ onNext }) {
  const [burst, setBurst] = useState(0);
  const { playSound } = useAudio();
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const t = setTimeout(() => {
      setBurst(1);
      playSound('fireworks');
      setTimeout(() => playSound('confetti'), 350);
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const celebrateAgain = () => {
    setBurst((b) => b + 1);
    playSound('fireworks');
    setTimeout(() => playSound('confetti'), 300);
  };

  return (
    <div className="scene-inner scene-09">
      <SceneBackground src={cfg.backgrounds.scene09} />
      <Balloons count={10} />
      <FloatingDecor seed={71} hearts density={0.7} />
      <CelebrationCanvas burst={burst} mode="both" continuous />
      <Eyebrow>{cfg.messages.celebrationEyebrow}</Eyebrow>
      <SceneTitle className="celebration-title">{cfg.messages.celebration}</SceneTitle>
      <p className="scene-subtitle">{cfg.messages.celebrationSub}</p>
      <div className="button-row">
        <PrimaryButton onClick={celebrateAgain} icon={false}>{cfg.buttons.celebrateAgain}</PrimaryButton>
        <PrimaryButton onClick={onNext}>{cfg.buttons.continue}</PrimaryButton>
      </div>
    </div>
  );
}

export default Scene09;
