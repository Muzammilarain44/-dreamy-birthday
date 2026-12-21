import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { birthdayConfig as cfg } from '../config/birthdayConfig.js';
import { SceneBackground } from '../components/SceneBackground.jsx';
import { useAudio } from '../components/AudioManager.jsx';
import { CelebrationCanvas } from '../components/Fireworks.jsx';
import { FloatingDecor } from '../components/Decorations.jsx';
import { Eyebrow, PrimaryButton } from '../components/ui.jsx';

/** SCENE 04 — Grand Birthday Reveal */
export function Scene04({ onNext }) {
  const [burst, setBurst] = useState(0);
  const titleRef = useRef(null);
  const { playSound } = useAudio();
  const heading = cfg.name ? `${cfg.title.replace(/!$/, '')}, ${cfg.name}!` : cfg.title;

  useEffect(() => {
    playSound('reveal');
    const t1 = setTimeout(() => setBurst(1), 350);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reveal-letter',
        { y: 70, opacity: 0, rotateX: -80, scale: 0.7 },
        { y: 0, opacity: 1, rotateX: 0, scale: 1, duration: 0.95, stagger: 0.045, ease: 'back.out(1.9)' },
      );
      gsap.to('.reveal-letter', {
        y: -7, duration: 1.6, delay: 1.2, stagger: 0.06,
        repeat: -1, yoyo: true, ease: 'sine.inOut',
      });
    }, titleRef);
    return () => { clearTimeout(t1); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="scene-inner scene-04">
      <SceneBackground src={cfg.backgrounds.scene04} />
      <FloatingDecor seed={37} hearts density={1.15} />
      <CelebrationCanvas burst={burst} mode="both" />
      <Eyebrow>{cfg.messages.revealEyebrow}</Eyebrow>
      <h2 ref={titleRef} className="reveal-title" aria-label={heading}>
        {heading.split(' ').map((word, wi) => (
          <span key={wi} className="reveal-word" aria-hidden="true">
            {word.split('').map((letter, li) => (
              <span key={li} className="reveal-letter">{letter}</span>
            ))}
          </span>
        ))}
      </h2>
      <p className="scene-subtitle">{cfg.messages.revealSub}</p>
      <PrimaryButton onClick={onNext}>{cfg.buttons.celebrate}</PrimaryButton>
    </div>
  );
}

export default Scene04;
