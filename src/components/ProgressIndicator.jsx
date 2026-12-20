/** Subtle 10-dot progress indicator with scene counter. */
export function ProgressIndicator({ scene, total = 10 }) {
  return (
    <div className="progress-indicator" aria-label={`Scene ${scene} of ${total}`}>
      <span className="progress-count">{String(scene).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
      <span className="progress-dots" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={`progress-dot ${i + 1 === scene ? 'is-current' : ''} ${i + 1 < scene ? 'is-done' : ''}`} />
        ))}
      </span>
    </div>
  );
}

export default ProgressIndicator;
