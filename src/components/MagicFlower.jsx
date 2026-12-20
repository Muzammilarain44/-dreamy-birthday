import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Large magical flower. Petals start closed (bud) and bloom open
 * with a GSAP stagger when `bloomed` becomes true.
 */
export function MagicFlower({ bloomed, onBloom, size = 'large' }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!bloomed || !rootRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.to('.magic-petal', {
        scaleY: 1,
        rotate: (i) => i * 36,
        opacity: 1,
        duration: 1.25,
        stagger: 0.07,
        ease: 'elastic.out(1, 0.65)',
      });
      gsap.to('.magic-petal-inner', {
        scaleY: 1,
        rotate: (i) => i * 45 + 20,
        opacity: 1,
        duration: 1.1,
        delay: 0.25,
        stagger: 0.06,
        ease: 'back.out(1.8)',
      });
      gsap.fromTo('.magic-flower-center', { scale: 0.4 }, { scale: 1, duration: 0.9, delay: 0.35, ease: 'back.out(2.2)' });
    }, rootRef);
    return () => ctx.revert();
  }, [bloomed]);

  return (
    <button
      ref={rootRef}
      type="button"
      className={`magic-flower magic-flower-${size} ${bloomed ? 'is-bloomed' : ''}`}
      onClick={onBloom}
      aria-label={bloomed ? 'Flower bloomed' : 'Tap to make the flower bloom'}
      aria-expanded={bloomed}
    >
      <span className="magic-flower-glow" />
      {Array.from({ length: 10 }).map((_, i) => (
        <span key={`o-${i}`} className="magic-petal" style={{ transform: `rotate(${i * 36}deg) scaleY(0.52)` }} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={`i-${i}`} className="magic-petal-inner" style={{ transform: `rotate(${i * 45 + 20}deg) scaleY(0.42)` }} />
      ))}
      <span className="magic-flower-center" />
      <span className="magic-stem" />
      <span className="magic-leaf leaf-left" />
      <span className="magic-leaf leaf-right" />
    </button>
  );
}

export default MagicFlower;
