import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { useAudio } from '../components/AudioManager.jsx';
import { Envelope } from '../components/Envelope.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, Hint, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 01 — Secret Invitation */
export function Scene01({ onNext }) {
  const [open, setOpen] = useState(false);
  const { playSound } = useAudio();

  const openEnvelope = () => {
    if (open) return;
    setOpen(true);
    playSound('envelope');
    setTimeout(() => playSound('sparkle'), 550);
  };

  return (
    <div className="scene-inner scene-01">
      <FloatingDecor seed={11} hearts />
      <Eyebrow>{cfg.messages.openingEyebrow}</Eyebrow>
      <SceneTitle>{cfg.messages.opening}</SceneTitle>
      <Envelope
        open={open}
        onOpen={openEnvelope}
        title={cfg.messages.invitationTitle}
        body={cfg.messages.invitationBody}
        name={cfg.name}
      />
      <AnimatePresence mode="wait">
        {open ? (
          <PrimaryButton key="continue" onClick={onNext}>{cfg.buttons.continue}</PrimaryButton>
        ) : (
          <motion.div key="open" exit={{ opacity: 0, y: -10 }}>
            <PrimaryButton onClick={openEnvelope}>{cfg.buttons.openInvitation}</PrimaryButton>
            <Hint>Tap the envelope — or the button</Hint>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Scene01;
