import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { useAudio } from '../components/AudioManager.jsx';
import { BirthdayLetter } from '../components/BirthdayLetter.jsx';
import { Envelope } from '../components/Envelope.jsx';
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
    setTimeout(() => { setStage('letter'); playSound('sparkle'); }, 1150);
  };

  return (
    <div className="scene-inner scene-07 scene-scrollable">
      <FloatingDecor seed={59} hearts density={0.8} />
      <Eyebrow>{cfg.messages.letterEyebrow}</Eyebrow>
      <SceneTitle>{cfg.messages.letterTitle}</SceneTitle>

      {stage !== 'letter' ? (
        <>
          <Envelope
            open={stage === 'envelope'}
            onOpen={openEnvelope}
            title={cfg.messages.letterTitle}
            body={cfg.messages.letter}
            name={cfg.name}
          />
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
