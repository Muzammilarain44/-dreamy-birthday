import { motion, useReducedMotion } from 'framer-motion';

/** Cinematic fade + zoom + blur transition between scenes. */
export function SceneTransition({ children, sceneKey }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      key={sceneKey}
      className="scene"
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06, filter: 'blur(10px)' }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
      transition={{ duration: reduce ? 0.25 : 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}

export default SceneTransition;
