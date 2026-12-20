import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { birthdayConfig as cfg } from './config/birthdayConfig.js';
import { AudioProvider, useAudio } from './components/AudioManager.jsx';
import { ProgressIndicator } from './components/ProgressIndicator.jsx';
import { SceneTransition } from './components/SceneTransition.jsx';
import Scene01 from './scenes/Scene01.jsx';
import Scene02 from './scenes/Scene02.jsx';
import Scene03 from './scenes/Scene03.jsx';
import Scene04 from './scenes/Scene04.jsx';
import Scene05 from './scenes/Scene05.jsx';
import Scene06 from './scenes/Scene06.jsx';
import Scene07 from './scenes/Scene07.jsx';
import Scene08 from './scenes/Scene08.jsx';
import Scene09 from './scenes/Scene09.jsx';
import Scene10 from './scenes/Scene10.jsx';

const TOTAL_SCENES = 10;

function Experience() {
  const [scene, setScene] = useState(1);
  const [runId, setRunId] = useState(0); // increments on replay → resets every scene
  const lockRef = useRef(false);
  const { startMusic } = useAudio();

  const goTo = useCallback((next) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setScene(Math.min(TOTAL_SCENES, Math.max(1, next)));
    window.scrollTo({ top: 0 });
    setTimeout(() => { lockRef.current = false; }, 650);
  }, []);

  const next = useCallback(() => goTo(scene + 1), [goTo, scene]);
  const back = useCallback(() => goTo(scene - 1), [goTo, scene]);

  const restart = useCallback(() => {
    if (lockRef.current) return;
    lockRef.current = true;
    setRunId((id) => id + 1);
    setScene(1);
    window.scrollTo({ top: 0 });
    setTimeout(() => { lockRef.current = false; }, 650);
  }, []);

  // Music may only start after the first user interaction.
  useEffect(() => {
    const unlock = () => startMusic();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [startMusic]);

  const themeVars = useMemo(() => ({
    '--baby-pink': cfg.colors.babyPink,
    '--lavender': cfg.colors.lavender,
    '--soft-cream': cfg.colors.softCream,
    '--peach': cfg.colors.peach,
    '--rose-pink': cfg.colors.rosePink,
    '--light-purple': cfg.colors.lightPurple,
    '--soft-plum': cfg.colors.softPlum,
    '--white': cfg.colors.white,
  }), []);

  const scenes = {
    1: <Scene01 onNext={next} />,
    2: <Scene02 onNext={next} />,
    3: <Scene03 onNext={next} />,
    4: <Scene04 onNext={next} />,
    5: <Scene05 onNext={next} />,
    6: <Scene06 onNext={next} />,
    7: <Scene07 onNext={next} />,
    8: <Scene08 onNext={next} />,
    9: <Scene09 onNext={next} />,
    10: <Scene10 onRestart={restart} />,
  };

  return (
    <main className="app" data-theme={cfg.theme} style={themeVars}>
      <div className="app-bg" aria-hidden="true">
        <span className="bg-orb orb-a" />
        <span className="bg-orb orb-b" />
        <span className="bg-orb orb-c" />
      </div>

      <header className="app-header">
        {scene > 1 ? (
          <button type="button" className="back-btn" onClick={back} aria-label={`${cfg.buttons.back} to previous scene`}>
            <ChevronLeft size={18} />
            <span>{cfg.buttons.back}</span>
          </button>
        ) : (
          <span className="header-spacer" />
        )}
        <ProgressIndicator scene={scene} total={TOTAL_SCENES} />
        <span className="header-spacer" />
      </header>

      <AnimatePresence mode="wait">
        <SceneTransition key={`${runId}-${scene}`} sceneKey={`${runId}-${scene}`}>
          {scenes[scene]}
        </SceneTransition>
      </AnimatePresence>
    </main>
  );
}

export default function App() {
  return (
    <AudioProvider>
      <Experience />
    </AudioProvider>
  );
}
