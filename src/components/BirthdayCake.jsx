import { motion } from 'framer-motion';
import { Flower } from './Decorations.jsx';

const CANDLES = [0, 1, 2, 3, 4];

/** Multi-layer pastel cake with flickering candles and smoke. */
export function BirthdayCake({ blown }) {
  return (
    <div className="cake-stage" role="img" aria-label="A pastel three-layer birthday cake with five candles">
      <Flower className="cake-flower cake-flower-a" />
      <Flower className="cake-flower cake-flower-b" />
      <div className="cake">
        <div className="candles">
          {CANDLES.map((i) => (
            <div key={i} className="candle" style={{ '--i': i }}>
              {blown ? (
                <motion.span
                  className="candle-smoke"
                  initial={{ opacity: 0.85, y: 0, scale: 0.6 }}
                  animate={{ opacity: 0, y: -46, scale: 1.7, x: i % 2 ? 8 : -8 }}
                  transition={{ duration: 1.7, delay: i * 0.09, ease: 'easeOut' }}
                />
              ) : (
                <span className="candle-flame" />
              )}
              <span className="candle-wick" />
              <span className="candle-stick" />
            </div>
          ))}
        </div>
        <div className="cake-tier tier-top"><span className="icing icing-top" /></div>
        <div className="cake-tier tier-mid"><span className="icing" /></div>
        <div className="cake-tier tier-bottom"><span className="icing" /></div>
        <div className="cake-plate" />
      </div>
    </div>
  );
}

export default BirthdayCake;
