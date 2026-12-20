import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

/** 3D pastel gift box: ribbon loosens, lid lifts, light bursts out. */
export function GiftBox({ open, onOpen }) {
  return (
    <div className="gift-stage">
      <motion.button
        type="button"
        className={`gift-box ${open ? 'is-open' : ''}`}
        onClick={onOpen}
        aria-label={open ? 'Gift opened' : 'Open your gift'}
        aria-expanded={open}
        animate={open ? { y: [0, -14, 0] } : { y: [0, -8, 0] }}
        transition={open ? { duration: 0.7 } : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="gift-glow" />
        <motion.span
          className="gift-light-burst"
          initial={false}
          animate={open ? { opacity: 1, scale: 1.6 } : { opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <Sparkles size={54} />
        </motion.span>
        <span className="gift-body">
          <span className="gift-ribbon-v" />
        </span>
        <motion.span
          className="gift-lid"
          initial={false}
          animate={open ? { y: -54, rotate: -13, x: -20 } : { y: 0, rotate: 0, x: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="gift-ribbon-v" />
          <span className="gift-bow bow-left" />
          <span className="gift-bow bow-right" />
          <span className="gift-bow-knot" />
        </motion.span>
        <span className="gift-shadow" />
      </motion.button>
    </div>
  );
}

export default GiftBox;
