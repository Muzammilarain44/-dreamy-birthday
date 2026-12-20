import { PetalRain } from './Decorations.jsx';

/** Scene 03 falling rose-petal layer. */
export function RoseRain({ count = 30 }) {
  return <PetalRain count={count} seed={23} />;
}

export default RoseRain;
