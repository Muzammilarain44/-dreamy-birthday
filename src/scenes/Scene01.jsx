import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 01 — Secret Invitation (image-first) */
export function Scene01({ onNext }) {
  const [open, setOpen] = useState(false);
  const { playSound } = useAudio();

  const openInvitation = () => {
    if (open) return;
    setOpen(true);
    playSound('envelope');
    setTimeout(() => playSound('sparkle'), 550);
  };

  return (
    <div className="scene-inner scene-01 scene-image-first scene-tappable" onClick={openInvitation}>
      <SceneBackground src={cfg.backgrounds.scene01} />
      <FloatingDecor seed={11} hearts />
      <div className="scene-head">
        <Eyebrow>{cfg.messages.openingEyebrow}</Eyebrow>
        <SceneTitle>{cfg.messages.opening}</SceneTitle>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="invitation-overlay"
            initial={{ opacity: 0, y: 70, scale: 0.92, rotateX: 24 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="envelope-card-eyebrow">For you</span>
            <span className="envelope-card-title">{cfg.messages.invitationTitle}</span>
            {cfg.name ? <span className="envelope-card-name">Dear {cfg.name},</span> : null}
            <span className="envelope-card-body">{cfg.messages.invitationBody}</span>
            <Heart className="envelope-card-heart" size={20} fill="currentColor" />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="scene-foot">
        {open ? (
          <PrimaryButton onClick={onNext}>{cfg.buttons.continue}</PrimaryButton>
        ) : (
          <PrimaryButton onClick={openInvitation}>{cfg.buttons.openInvitation}</PrimaryButton>
        )}
      </div>
    </div>
  );
}

export default Scene01;
