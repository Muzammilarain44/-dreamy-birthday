import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flower2, X } from 'lucide-react';

/** Polaroid gallery with lightbox, keyboard navigation and graceful fallbacks. */
export function PhotoGallery({ items }) {
  const [selected, setSelected] = useState(null);
  const [broken, setBroken] = useState(() => new Set());

  const close = useCallback(() => setSelected(null), []);
  const step = useCallback((dir) => {
    setSelected((s) => (s === null ? s : (s + dir + items.length) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selected === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close, selected, step]);

  const markBroken = (i) => setBroken((prev) => new Set(prev).add(i));

  const renderImage = (item, i, large = false) => (
    broken.has(i) ? (
      <span className="gallery-placeholder" role="img" aria-label={item.alt || item.caption}>
        <Flower2 size={large ? 72 : 44} />
        <span>{item.caption}</span>
      </span>
    ) : (
      <img
        src={item.image}
        alt={item.alt || item.caption || 'Birthday memory'}
        loading={large ? 'eager' : 'lazy'}
        onError={() => markBroken(i)}
        draggable="false"
      />
    )
  );

  return (
    <>
      <div className="gallery-grid">
        {items.map((item, i) => (
          <motion.button
            key={`${item.image}-${i}`}
            type="button"
            className="polaroid"
            style={{ '--tilt': `${[-3, 2, -1.5, 3, -2][i % 5]}deg` }}
            onClick={() => setSelected(i)}
            initial={{ opacity: 0, y: 34, rotate: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.07, duration: 0.6, ease: 'easeOut' }}
            whileHover={{ scale: 1.04, rotate: 0, zIndex: 3 }}
            whileTap={{ scale: 0.97 }}
            aria-label={`View photo: ${item.caption || `memory ${i + 1}`}`}
          >
            <span className="polaroid-photo">{renderImage(item, i)}</span>
            {item.caption ? <span className="polaroid-caption">{item.caption}</span> : null}
          </motion.button>
        ))}
      </div>

      {createPortal(
        <AnimatePresence>
          {selected !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={items[selected].caption || 'Photo viewer'}
          >
            <motion.figure
              className="lightbox-card"
              initial={{ scale: 0.86, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              {renderImage(items[selected], selected, true)}
              {items[selected].caption && <figcaption>{items[selected].caption}</figcaption>}
              <span className="lightbox-count">{selected + 1} / {items.length}</span>
            </motion.figure>
            <button type="button" className="lightbox-btn lightbox-close" onClick={close} aria-label="Close photo viewer">
              <X size={22} />
            </button>
            <button
              type="button"
              className="lightbox-btn lightbox-prev"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={26} />
            </button>
            <button
              type="button"
              className="lightbox-btn lightbox-next"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label="Next photo"
            >
              <ChevronRight size={26} />
            </button>
          </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

export default PhotoGallery;
