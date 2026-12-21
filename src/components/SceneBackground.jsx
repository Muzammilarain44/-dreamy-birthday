import { useState } from 'react';

/**
 * Full-screen cinematic scene artwork with a slow Ken Burns drift
 * and a soft pastel scrim so text stays readable.
 * If the image is missing, the pastel gradient app background shows.
 * tone="soft" adds a stronger white veil (gallery / letter scenes).
 */
export function SceneBackground({ src, tone = 'cinematic' }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <div className={`scene-bg scene-bg-${tone}`} aria-hidden="true">
      <img src={src} alt="" draggable="false" onError={() => setFailed(true)} />
      <span className="scene-bg-scrim" />
    </div>
  );
}

export default SceneBackground;
