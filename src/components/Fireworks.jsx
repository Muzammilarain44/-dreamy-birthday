import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const COLORS = ['#F5AFC5', '#DCCBFF', '#FFCBA4', '#FFD6E5', '#E9DDFB', '#ffffff'];

/**
 * Canvas celebration engine: confetti bursts + pastel fireworks.
 * `burst` — increment this number to fire a new celebration.
 * `mode`  — 'confetti' | 'fireworks' | 'both'
 * Particle counts scale down on small screens; everything is
 * cleaned up on unmount and respects reduced-motion.
 */
export function CelebrationCanvas({ burst = 0, mode = 'both', continuous = false }) {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();
  const stateRef = useRef({ particles: [], raf: 0, lastFirework: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const state = stateRef.current;
    let width = 0;
    let height = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const scale = () => (width < 640 ? 0.55 : 1) * (reduce ? 0.3 : 1);

    const spawnConfetti = () => {
      const n = Math.round(130 * scale());
      for (let i = 0; i < n; i += 1) {
        state.particles.push({
          kind: 'confetti',
          x: Math.random() * width,
          y: -20 - Math.random() * height * 0.35,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 1.6 + Math.random() * 3.2,
          size: 5 + Math.random() * 7,
          color: COLORS[i % COLORS.length],
          rotation: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.25,
          shape: Math.random() > 0.5 ? 'rect' : 'circle',
          life: 1,
        });
      }
    };

    const spawnFirework = () => {
      const cx = width * (0.15 + Math.random() * 0.7);
      const cy = height * (0.14 + Math.random() * 0.4);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const n = Math.round(70 * scale());
      for (let i = 0; i < n; i += 1) {
        const angle = (i / n) * Math.PI * 2 + Math.random() * 0.15;
        const speed = 1.6 + Math.random() * 3.6;
        state.particles.push({
          kind: 'spark',
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.6 + Math.random() * 2.2,
          color,
          life: 1,
          decay: 0.008 + Math.random() * 0.012,
        });
      }
    };

    state.spawnConfetti = spawnConfetti;
    state.spawnFirework = spawnFirework;

    const tick = (now) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      if (continuous && !reduce && now - state.lastFirework > 1100) {
        state.lastFirework = now;
        if (mode !== 'confetti') spawnFirework();
        if (mode !== 'fireworks' && Math.random() > 0.45) spawnConfetti();
      }
      state.particles = state.particles.filter((p) => p.y < height + 40 && p.life > 0);
      for (const p of state.particles) {
        if (p.kind === 'confetti') {
          p.x += p.vx + Math.sin((p.y + p.rotation * 40) / 26) * 0.9;
          p.y += p.vy;
          p.rotation += p.vr;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = 0.92;
          ctx.fillStyle = p.color;
          if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        } else {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.035;
          p.vx *= 0.985;
          p.life -= p.decay;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(state.raf);
      window.removeEventListener('resize', resize);
      state.particles = [];
    };
  }, [continuous, mode, reduce]);

  useEffect(() => {
    if (!burst) return;
    const state = stateRef.current;
    if (mode !== 'fireworks') state.spawnConfetti?.();
    if (mode !== 'confetti') {
      state.spawnFirework?.();
      const t = setTimeout(() => state.spawnFirework?.(), 280);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [burst, mode]);

  return <canvas ref={canvasRef} className="celebration-canvas" aria-hidden="true" />;
}

export default CelebrationCanvas;
