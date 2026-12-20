import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

/** 3D animated envelope with wax-seal heart and rising invitation card. */
export function Envelope({ open, onOpen, title, body, name }) {
  return (
    <div className="envelope-stage">
      <motion.button
        type="button"
        className={`envelope ${open ? 'is-open' : ''}`}
        onClick={onOpen}
        aria-label={open ? 'Invitation opened' : 'Open your invitation envelope'}
        aria-expanded={open}
        whileHover={open ? undefined : { scale: 1.03, rotate: -1 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="envelope-back" />
        <motion.span
          className="envelope-card"
          initial={false}
          animate={open ? { y: '-30%', scale: 1.03, opacity: 1 } : { y: '7%', scale: 0.95, opacity: 0 }}
          transition={{ delay: open ? 0.45 : 0, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="envelope-card-eyebrow">For you</span>
          <span className="envelope-card-title">{title}</span>
          {name ? <span className="envelope-card-name">Dear {name},</span> : null}
          <span className="envelope-card-body">{body}</span>
          <Heart className="envelope-card-heart" size={20} fill="currentColor" />
        </motion.span>
        <span className="envelope-front" />
        <span className="envelope-flap" />
        <motion.span
          className="wax-seal"
          initial={false}
          animate={open ? { scale: 0, rotate: 40, opacity: 0 } : { scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          <Heart size={22} fill="currentColor" />
        </motion.span>
      </motion.button>
    </div>
  );
}

export default Envelope;
