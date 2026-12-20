import { useEffect, useRef, useState } from 'react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { useAudio } from '../components/AudioManager.jsx';
import { GiftBox } from '../components/GiftBox.jsx';
import { CelebrationCanvas } from '../components/Fireworks.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, Hint, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 02 — Mystery Gift Box */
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
    <div className="scene-inner scene-02">
      <FloatingDecor seed={17} />
      <CelebrationCanvas burst={burst} mode="confetti" />
      <Eyebrow>{cfg.messages.giftEyebrow}</Eyebrow>
      <SceneTitle>{cfg.messages.gift}</SceneTitle>
      <GiftBox open={open} onOpen={openGift} />
      {open ? <Hint>A little magic is coming…</Hint> : (
        <>
          <PrimaryButton onClick={openGift}>{cfg.buttons.openGift}</PrimaryButton>
          <Hint>{cfg.messages.giftHint}</Hint>
        </>
      )}
    </div>
  );
}

export default Scene02;
