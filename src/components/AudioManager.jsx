import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig.js';

const AudioContextRef = createContext(null);

export function useAudio() {
  return useContext(AudioContextRef) ?? { playSound: () => {}, startMusic: () => {} };
}

/**
 * Central audio system.
 * - Background music starts only after the first user interaction.
 * - Fade in / fade out, play, pause, mute and volume control.
 * - Every failure is swallowed: audio can never block navigation.
 */
export function AudioProvider({ children }) {
  const cfg = birthdayConfig.audio;
  const musicRef = useRef(null);
  const fadeRef = useRef(null);
  const startedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(cfg.volume ?? 0.55);
  const [panelOpen, setPanelOpen] = useState(false);

  const getMusic = useCallback(() => {
    if (!musicRef.current) {
      const audio = new Audio(cfg.background);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      audio.addEventListener('error', () => setPlaying(false));
      musicRef.current = audio;
    }
    return musicRef.current;
  }, [cfg.background]);

  const fadeTo = useCallback((target, duration = 900, thenPause = false) => {
    const audio = getMusic();
    cancelAnimationFrame(fadeRef.current);
    const from = audio.volume;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      audio.volume = Math.min(1, Math.max(0, from + (target - from) * t));
      if (t < 1) fadeRef.current = requestAnimationFrame(step);
      else if (thenPause) audio.pause();
    };
    fadeRef.current = requestAnimationFrame(step);
  }, [getMusic]);

  const startMusic = useCallback(() => {
    if (!cfg.enabled || startedRef.current) return;
    startedRef.current = true;
    const audio = getMusic();
    audio.play()
      .then(() => { setPlaying(true); fadeTo(muted ? 0 : volume); })
      .catch(() => { setPlaying(false); startedRef.current = false; });
  }, [cfg.enabled, fadeTo, getMusic, muted, volume]);

  const togglePlay = useCallback(() => {
    if (!cfg.enabled) return;
    const audio = getMusic();
    if (playing) {
      fadeTo(0, 500, true);
      setPlaying(false);
    } else {
      startedRef.current = true;
      audio.play()
        .then(() => { setPlaying(true); fadeTo(muted ? 0 : volume); })
        .catch(() => setPlaying(false));
    }
  }, [cfg.enabled, fadeTo, getMusic, muted, playing, volume]);

  const toggleMute = useCallback(() => {
    setMuted((m) => {
      const next = !m;
      if (musicRef.current && playing) fadeTo(next ? 0 : volume, 350);
      return next;
    });
  }, [fadeTo, playing, volume]);

  const changeVolume = useCallback((value) => {
    setVolume(value);
    if (musicRef.current && playing && !muted) musicRef.current.volume = value;
  }, [muted, playing]);

  const playSound = useCallback((name) => {
    if (!cfg.enabled || muted) return;
    const src = cfg.sounds?.[name];
    if (!src) return;
    try {
      const sfx = new Audio(src);
      sfx.volume = Math.min(1, volume + 0.25);
      sfx.play().catch(() => {});
    } catch {
      /* audio must never break the experience */
    }
  }, [cfg.enabled, cfg.sounds, muted, volume]);

  useEffect(() => () => {
    cancelAnimationFrame(fadeRef.current);
    if (musicRef.current) { musicRef.current.pause(); musicRef.current.src = ''; }
  }, []);

  const value = useMemo(
    () => ({ playSound, startMusic, playing, muted }),
    [playSound, startMusic, playing, muted],
  );

  return (
    <AudioContextRef.Provider value={value}>
      {children}
      {cfg.enabled && (
        <div className="audio-dock">
          {panelOpen && (
            <div className="audio-panel" role="group" aria-label="Music controls">
              <button type="button" className="audio-btn" onClick={togglePlay} aria-label={playing ? 'Pause music' : 'Play music'}>
                {playing ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button type="button" className="audio-btn" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
                {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => changeVolume(Number(e.target.value))}
                aria-label="Music volume"
                className="audio-volume"
              />
            </div>
          )}
          <button
            type="button"
            className={`audio-fab ${playing && !muted ? 'is-playing' : ''}`}
            onClick={() => { startMusic(); setPanelOpen((o) => !o); }}
            aria-label="Music controls"
            aria-expanded={panelOpen}
          >
            <Music size={20} />
          </button>
        </div>
      )}
    </AudioContextRef.Provider>
  );
}
