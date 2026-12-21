import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { BirthdayLetter } from '../components/BirthdayLetter.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, PrimaryButton, SceneTitle } from '../components/ui.jsx';

/** SCENE 07 — Heartfelt Birthday Letter */
export function Scene07({ onNext }) {
  const [stage, setStage] = useState('sealed'); // sealed → envelope → letter
  const { playSound } = useAudio();

  const openEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('envelope');
    playSound('envelope');
    setTimeout(() => { setStage('letter'); playSound('sparkle'); }, 900);
  };

  return (
    <div className="scene-inner scene-07 scene-scrollable">
      <SceneBackground src={cfg.backgrounds.scene07} tone="soft" />
      <FloatingDecor seed={59} hearts density={0.8} />
      <Eyebrow>{cfg.messages.letterEyebrow}</Eyebrow>
      <SceneTitle>{cfg.messages.letterTitle}</SceneTitle>

      {stage !== 'letter' ? (
        <>
          <div className="scene-spacer" aria-hidden="true" />
          <PrimaryButton onClick={openEnvelope} disabled={stage !== 'sealed'}>
            {cfg.buttons.openLetter}
          </PrimaryButton>
        </>
      ) : (
        <AnimatePresence>
          <motion.div
            key="letter"
            className="letter-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <BirthdayLetter
              open
              title={cfg.messages.letterTitle}
              heading={cfg.messages.letter}
              paragraphs={cfg.messages.letterParagraphs}
              signOff={cfg.messages.letterSignOff}
              name={cfg.name}
            />
            <PrimaryButton onClick={onNext}>{cfg.buttons.continue}</PrimaryButton>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

export default Scene07;
