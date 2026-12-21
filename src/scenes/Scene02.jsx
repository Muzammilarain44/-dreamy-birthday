import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { CelebrationCanvas } from '../components/Fireworks.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, Hint, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 02 — Mystery Gift Box (image-first) */
export function Scene02({ onNext }) {
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const timer = useRef(null);
  const { playSound } = useAudio();

  useEffect(() => () => clearTimeout(timer.current), []);

  const openGift = () => {
    if (open) return;
    setOpen(true);
    playSound('gift');
    setTimeout(() => { setBurst(1); playSound('confetti'); }, 420);
    timer.current = setTimeout(onNext, 2400);
  };

  return (
    <div className="scene-inner scene-02 scene-image-first scene-tappable" onClick={openGift}>
      <SceneBackground src={cfg.backgrounds.scene02} />
      <FloatingDecor seed={17} />
      <CelebrationCanvas burst={burst} mode="confetti" />
      <div className="scene-head">
        <Eyebrow>{cfg.messages.giftEyebrow}</Eyebrow>
        <SceneTitle>{cfg.messages.gift}</SceneTitle>
      </div>
      {open && (
        <motion.div
          className="sparkle-burst"
          initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
          animate={{ opacity: 1, scale: 1.5, rotate: 12 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          aria-hidden="true"
        >
          <Sparkles size={72} />
        </motion.div>
      )}
      <div className="scene-foot">
        {open ? <Hint>A little magic is coming…</Hint> : (
          <>
            <PrimaryButton onClick={openGift}>{cfg.buttons.openGift}</PrimaryButton>
            <Hint>{cfg.messages.giftHint}</Hint>
          </>
        )}
      </div>
    </div>
  );
}

export default Scene02;
