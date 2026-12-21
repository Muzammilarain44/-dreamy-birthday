import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart, Music, VolumeX } from 'lucide-react';
import { letterConfig as cfg } from './config/letterConfig.js';
import { Passkey } from './components/Passkey.jsx';
import { LetterGallery } from './components/LetterGallery.jsx';

/**
 * Stages: gift -> roses -> intro -> loading -> passkey -> unlocking -> letter
 */
export default function App() {
  const [stage, setStage] = useState('gift');
  const [muted, setMuted] = useState(false);
  const musicRef = useRef(null);
  const timers = useRef([]);

  const later = useCallback((fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const t = setTimeout(() => window.scrollTo({ top: 0 }), 80);
    return () => clearTimeout(t);
  }, [stage]);

  const playSound = useCallback((name) => {
    try {
      const audio = new Audio(cfg.audio[name]);
      audio.volume = 0.6;
      audio.play().catch(() => {});
    } catch { /* audio must never block the experience */ }
  }, []);

  const startMusic = useCallback(() => {
    try {
      if (!musicRef.current) {
        musicRef.current = new Audio(cfg.audio.music);
        musicRef.current.loop = true;
        musicRef.current.volume = cfg.audio.volume;
      }
      musicRef.current.play().catch(() => {});
    } catch { /* ignore */ }
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (musicRef.current) musicRef.current.muted = next;
  };

  const openGift = () => {
    if (stage !== 'gift') return;
    startMusic();
    playSound('envelope');
    setStage('roses');
    later(() => setStage('intro'), 3400);
  };

  const toPasskey = () => {
    setStage('loading');
    later(() => setStage('passkey'), 1700);
  };

  const unlocked = () => {
    setStage('unlocking');
    later(() => setStage('letter'), 1900);
  };

  const replay = () => setStage('gift');

  return (
    <main className="app">
      <button
        type="button"
        className="music-btn"
        onClick={toggleMute}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
      >
        {muted ? <VolumeX size={18} /> : <Music size={18} />}
      </button>

      <AnimatePresence mode="wait">
        {stage === 'gift' && (
          <motion.section
            key="gift"
            className="stage gift-stage"
            onClick={openGift}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.img
              className="gift-img blend"
              src={cfg.images.gift}
              alt="A pink gift box"
              draggable="false"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.04, rotate: -1.5 }}
              whileTap={{ scale: 0.95 }}
            />
            <motion.p
              className="script-title small"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
            >
              {cfg.giftText}
            </motion.p>
            <motion.p
              className="hint pulse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {cfg.giftHint}
            </motion.p>
          </motion.section>
        )}

        {stage === 'roses' && (
          <motion.section key="roses" className="stage roses-stage" exit={{ opacity: 0 }}>
            <motion.img
              className="roses-img"
              src={cfg.images.roses}
              alt=""
              draggable="false"
              initial={{ y: '-104%' }}
              animate={{ y: ['-104%', '0%', '0%', '0%'], x: ['0%', '0%', '0%', '104%'] }}
              transition={{ duration: 3.3, times: [0, 0.42, 0.68, 1], ease: [0.65, 0, 0.35, 1] }}
            />
          </motion.section>
        )}

        {stage === 'intro' && (
          <motion.section
            key="intro"
            className="intro-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.8 }}
          >
            <div className="intro-hero">
              <motion.h1
                className="script-title"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {cfg.introTitle}
              </motion.h1>
              <motion.p
                className="intro-sub"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                {cfg.introSubtitle}
              </motion.p>
              <motion.img
                className="couple-img blend"
                src={cfg.images.couple}
                alt="A cute couple illustration"
                draggable="false"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.55, duration: 0.9 }}
              />
              <div className="scroll-dots" aria-hidden="true"><span /><span /><span /></div>
              <ChevronDown className="scroll-chevron" size={22} aria-hidden="true" />
            </div>
            <motion.div
              className="quote-card"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85 }}
            >
              {cfg.quote.split('\n').map((line) => <p key={line}>{line}</p>)}
              <Heart className="tiny-heart" size={14} fill="currentColor" aria-hidden="true" />
            </motion.div>
            <button type="button" className="soft-btn" onClick={toPasskey}>
              {cfg.introButton}
            </button>
          </motion.section>
        )}

        {(stage === 'loading' || stage === 'unlocking') && (
          <motion.section
            key={stage}
            className="stage loading-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              className="wreath-img blend"
              src={cfg.images.wreath}
              alt=""
              draggable="false"
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            />
            <Heart className="loading-heart" size={26} fill="currentColor" aria-hidden="true" />
            {stage === 'unlocking' && <p className="script-title small">{cfg.unlockedText}</p>}
          </motion.section>
        )}

        {stage === 'passkey' && (
          <motion.section
            key="passkey"
            className="stage"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
          >
            <Passkey onUnlock={unlocked} playSound={playSound} />
          </motion.section>
        )}

        {stage === 'letter' && (
          <motion.section
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <LetterGallery onReplay={replay} />
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
