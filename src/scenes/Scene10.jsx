import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { CelebrationCanvas } from '../components/Fireworks.jsx';
import { FloatingDecor, PetalRain } from '../components/Decorations.jsx';
import { Eyebrow } from '../components/ui.jsx';

/** SCENE 10 — Final Surprise */
export function Scene10({ onRestart }) {
  const { playSound } = useAudio();
  const finalHeading = cfg.name ? `${cfg.messages.final.replace(/!$/, '')}, ${cfg.name}!` : cfg.messages.final;

  return (
    <div className="scene-inner scene-10">
      <SceneBackground src={cfg.backgrounds.scene10} />
      <PetalRain count={16} seed={83} />
      <FloatingDecor seed={79} hearts density={1.1} />
      <CelebrationCanvas burst={1} mode="confetti" />
      <Eyebrow>{cfg.messages.finalEyebrow}</Eyebrow>
      <motion.div
        className="final-badge"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.25 }}
        aria-hidden="true"
      >
        <Sparkles size={34} />
      </motion.div>
      <motion.h2
        className="final-title"
        initial={{ opacity: 0, y: 30, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {finalHeading}
      </motion.h2>
      <motion.p
        className="final-sub"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.75 }}
      >
        {cfg.messages.finalSub}
      </motion.p>
      <motion.button
        type="button"
        className="primary-btn"
        onClick={() => { playSound('sparkle'); onRestart(); }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        whileHover={{ scale: 1.045, y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        <RotateCcw size={19} aria-hidden="true" />
        <span>{cfg.buttons.experienceAgain}</span>
      </motion.button>
    </div>
  );
}

export default Scene10;
