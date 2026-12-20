import { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Deterministic pseudo-random so layouts are stable between renders. */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Butterfly({ className = '', style }) {
  return (
    <span className={`butterfly ${className}`} style={style} aria-hidden="true">
      <span className="butterfly-wing wing-left" />
      <span className="butterfly-wing wing-right" />
      <span className="butterfly-body" />
    </span>
  );
}

export function Flower({ className = '', style, petals = 6 }) {
  return (
    <span className={`css-flower ${className}`} style={style} aria-hidden="true">
      {Array.from({ length: petals }).map((_, i) => (
        <span key={i} className="css-petal" style={{ transform: `rotate(${(360 / petals) * i}deg) translateY(-58%)` }} />
      ))}
      <span className="css-flower-center" />
    </span>
  );
}

/** Floating butterflies, flowers, hearts and glowing particles. */
export function FloatingDecor({ density = 1, hearts = false, seed = 11 }) {
  const reduce = useReducedMotion();
  const items = useMemo(() => {
    const rand = seeded(seed);
    const count = reduce ? 4 : Math.round(16 * density);
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: rand() * 96,
      top: rand() * 92,
      size: 10 + rand() * 26,
      delay: rand() * 8,
      duration: 7 + rand() * 9,
      kind: i % 5 === 0 ? 'butterfly' : i % 5 === 1 ? 'flower' : hearts && i % 5 === 2 ? 'heart' : 'sparkle',
      hue: rand(),
    }));
  }, [density, hearts, reduce, seed]);

  return (
    <div className="floating-decor" aria-hidden="true">
      {items.map((item) => {
        const style = {
          left: `${item.left}%`,
          top: `${item.top}%`,
          width: item.size,
          height: item.size,
          animationDelay: `${item.delay}s`,
          animationDuration: `${item.duration}s`,
          '--hue-shift': item.hue,
        };
        if (item.kind === 'butterfly') return <Butterfly key={item.id} className="float-item" style={style} />;
        if (item.kind === 'flower') return <Flower key={item.id} className="float-item" style={style} />;
        if (item.kind === 'heart') return <span key={item.id} className="float-item float-heart" style={style}>♥</span>;
        return <span key={item.id} className="float-item float-sparkle" style={style} />;
      })}
    </div>
  );
}

/** Falling rose petals (Scene 03 and gentle variants). */
export function PetalRain({ count = 26, seed = 23 }) {
  const reduce = useReducedMotion();
  const petals = useMemo(() => {
    const rand = seeded(seed);
    const n = reduce ? 6 : count;
    return Array.from({ length: n }).map((_, i) => ({
      id: i,
      left: rand() * 100,
      size: 12 + rand() * 22,
      delay: -(rand() * 12),
      duration: 7 + rand() * 8,
      sway: 30 + rand() * 70,
      tone: rand(),
    }));
  }, [count, reduce, seed]);

  return (
    <div className="petal-rain" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="falling-petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.82,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            '--sway': `${p.sway}px`,
            '--tone': p.tone,
          }}
        />
      ))}
    </div>
  );
}

/** Pastel balloons rising gently (Scene 09). */
export function Balloons({ count = 9 }) {
  const reduce = useReducedMotion();
  const balloons = useMemo(() => {
    const rand = seeded(41);
    const colors = ['#F5AFC5', '#DCCBFF', '#FFCBA4', '#FFD6E5', '#E9DDFB'];
    return Array.from({ length: reduce ? 4 : count }).map((_, i) => ({
      id: i,
      left: 3 + rand() * 90,
      size: 44 + rand() * 54,
      delay: -(rand() * 16),
      duration: 11 + rand() * 9,
      color: colors[i % colors.length],
    }));
  }, [count, reduce]);

  return (
    <div className="balloons" aria-hidden="true">
      {balloons.map((b) => (
        <span
          key={b.id}
          className="balloon"
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size * 1.18,
            background: `radial-gradient(circle at 32% 28%, #ffffffcc, ${b.color} 55%)`,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
