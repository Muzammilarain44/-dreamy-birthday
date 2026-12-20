import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

/** Elegant letter paper that unfolds, with gradual paragraph reveal. */
export function BirthdayLetter({ open, title, heading, paragraphs, signOff, name }) {
  return (
    <motion.article
      className="letter-paper"
      initial={{ rotateX: 72, opacity: 0, y: 60, scale: 0.92 }}
      animate={open ? { rotateX: 0, opacity: 1, y: 0, scale: 1 } : { rotateX: 72, opacity: 0, y: 60, scale: 0.92 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!open}
    >
      <span className="letter-tape" aria-hidden="true" />
      <p className="letter-kicker">{title}</p>
      <h3 className="letter-heading">{heading}</h3>
      {name ? <p className="letter-dear">Dear {name},</p> : null}
      {paragraphs.map((paragraph, i) => (
        <motion.p
          key={i}
          className="letter-paragraph"
          initial={{ opacity: 0, y: 14 }}
          animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ delay: open ? 0.55 + i * 0.45 : 0, duration: 0.7 }}
        >
          {paragraph}
        </motion.p>
      ))}
      <motion.p
        className="letter-signoff"
        initial={{ opacity: 0 }}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ delay: open ? 0.7 + paragraphs.length * 0.45 : 0, duration: 0.7 }}
      >
        {signOff}
        <Heart size={17} fill="currentColor" aria-hidden="true" />
      </motion.p>
    </motion.article>
  );
}

export default BirthdayLetter;
