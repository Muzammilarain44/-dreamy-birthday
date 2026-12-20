import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function Eyebrow({ children }) {
  return (
    <motion.p
      className="eyebrow"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      {children}
    </motion.p>
  );
}

export function SceneTitle({ children, className = '' }) {
  return (
    <motion.h2
      className={`scene-title ${className}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.h2>
  );
}

export function PrimaryButton({ children, onClick, disabled = false, icon = true }) {
  return (
    <motion.button
      type="button"
      className="primary-btn"
      onClick={onClick}
      disabled={disabled}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.3 }}
      whileHover={disabled ? undefined : { scale: 1.045, y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
    >
      <span>{children}</span>
      {icon && <ArrowRight size={19} aria-hidden="true" />}
    </motion.button>
  );
}

export function Hint({ children }) {
  return (
    <motion.p
      className="scene-hint"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.55, duration: 0.6 }}
    >
      {children}
    </motion.p>
  );
}
