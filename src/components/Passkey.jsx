import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Delete, Heart } from 'lucide-react';
import { letterConfig as cfg } from '../config/letterConfig.js';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

export function Passkey({ onUnlock, playSound }) {
  const [code, setCode] = useState('');
  const [state, setState] = useState('idle'); // idle | wrong | correct
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const press = (key) => {
    if (state !== 'idle' || !key) return;
    if (key === 'del') {
      setCode((c) => c.slice(0, -1));
      return;
    }
    if (code.length >= 4) return;
    const next = code + key;
    setCode(next);
    if (next.length === 4) {
      if (next === cfg.passkey) {
        setState('correct');
        playSound('sparkle');
        timer.current = setTimeout(onUnlock, 1100);
      } else {
        setState('wrong');
        timer.current = setTimeout(() => { setCode(''); setState('idle'); }, 850);
      }
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (/^[0-9]$/.test(e.key)) press(e.key);
      if (e.key === 'Backspace') press('del');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <motion.div
      className="passkey"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <img className="passkey-wreath" src={cfg.images.wreath} alt="" draggable="false" />
      <h2 className="script-title small">{state === 'correct' ? cfg.unlockedText : cfg.passkeyTitle}</h2>
      <motion.div
        className="passkey-dots"
        animate={state === 'wrong' ? { x: [0, -12, 12, -8, 8, 0] } : { x: 0 }}
        transition={{ duration: 0.45 }}
        aria-label={`${code.length} of 4 digits entered`}
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`dot ${i < code.length ? 'filled' : ''} ${state === 'wrong' ? 'wrong' : ''} ${state === 'correct' ? 'correct' : ''}`}
          />
        ))}
      </motion.div>
      <div className="keypad">
        {KEYS.map((key, i) => (
          key === '' ? <span key={i} /> : (
            <motion.button
              key={i}
              type="button"
              className="key"
              onClick={() => press(key)}
              whileTap={{ scale: 0.9 }}
              aria-label={key === 'del' ? 'Delete' : `Digit ${key}`}
            >
              {key === 'del' ? <Delete size={22} /> : key}
            </motion.button>
          )
        ))}
      </div>
      <p className="hint">{cfg.passkeyHint}</p>
      <Heart className="tiny-heart" size={14} fill="currentColor" aria-hidden="true" />
    </motion.div>
  );
}

export default Passkey;
