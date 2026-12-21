import { motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { letterConfig as cfg } from '../config/letterConfig.js';

const TILTS = [-7, 5, -4, 8, -6, 4, -8, 6, -3];

export function LetterGallery({ onReplay }) {
  return (
    <div className="letter-page">
      <div className="polaroid-field" aria-hidden="true">
        {cfg.photos.map((photo, i) => (
          <motion.figure
            key={photo.src + i}
            className={`polaroid p${i + 1}`}
            initial={{ opacity: 0, y: -46, rotate: TILTS[i % TILTS.length] * 2.4 }}
            animate={{ opacity: 1, y: 0, rotate: TILTS[i % TILTS.length] }}
            transition={{ delay: 0.12 * i, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={photo.src} alt="" draggable="false" loading="lazy" />
            <figcaption>{photo.caption}</figcaption>
          </motion.figure>
        ))}
      </div>

      <motion.article
        className="letter-paper"
        initial={{ opacity: 0, y: 90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="letter-title">
          {cfg.letterTitle}{cfg.name ? ` ${cfg.name},` : ''}
        </h2>
        {cfg.letter.map((paragraph, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7 }}
          >
            {paragraph}
          </motion.p>
        ))}
        <p className="letter-signoff">{cfg.letterSignOff}</p>
        <Heart className="tiny-heart" size={15} fill="currentColor" aria-hidden="true" />
      </motion.article>

      <motion.div
        className="final-block"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9 }}
      >
        <h2 className="script-title final">{cfg.finalText}</h2>
        <p className="final-sub">{cfg.finalSub}</p>
        <button type="button" className="soft-btn" onClick={onReplay}>
          <RotateCcw size={16} /> {cfg.replayButton}
        </button>
      </motion.div>
    </div>
  );
}

export default LetterGallery;
