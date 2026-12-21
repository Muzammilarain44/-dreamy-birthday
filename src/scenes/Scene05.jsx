import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { CelebrationCanvas } from '../components/Fireworks.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, Hint, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 05 — Birthday Cake (image-first) */
export function Scene05({ onNext }) {
  const [blown, setBlown] = useState(false);
  const [burst, setBurst] = useState(0);
  const { playSound } = useAudio();

  const blow = () => {
    if (blown) return;
    setBlown(true);
    playSound('blow');
    setTimeout(() => { setBurst(1); playSound('confetti'); }, 750);
  };

  return (
    <div className="scene-inner scene-05 scene-image-first scene-tappable" onClick={blow}>
      <SceneBackground src={cfg.backgrounds.scene05} />
      <FloatingDecor seed={43} hearts density={0.85} />
      <CelebrationCanvas burst={burst} mode="confetti" />
      <div className="scene-head">
        <Eyebrow>{cfg.messages.cakeEyebrow}</Eyebrow>
        <SceneTitle>{cfg.messages.cake}</SceneTitle>
      </div>
      <div className="scene-foot">
        <AnimatePresence mode="wait">
          {blown ? (
            <motion.div key="done" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <Hint>{cfg.messages.cakeDone}</Hint>
              <PrimaryButton onClick={onNext}>{cfg.buttons.continue}</PrimaryButton>
            </motion.div>
          ) : (
            <motion.div key="blow" exit={{ opacity: 0, y: -10 }}>
              <PrimaryButton onClick={blow} icon={false}>{cfg.buttons.blowCandles}</PrimaryButton>
              <Hint>{cfg.messages.cakeHint}</Hint>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Scene05;
