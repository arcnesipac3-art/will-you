import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import BowDecoration from './BowDecoration';
import ConfessionCard from './ConfessionCard';
export default function Celebration({ onReplay }: { onReplay: () => void }) {
  const still = useReducedMotion();
  const bits = useMemo(() => Array.from({ length: 40 }, () => ({
    x: (Math.random() - 0.5) * window.innerWidth, y: -100 - Math.random() * 300, turn: Math.random() * 360, size: 10 + Math.random() * 14,
  })), []);
  return (
    <>
      {!still && <div className="confetti" aria-hidden>
        {bits.map((b, i) => (
          <motion.span key={i} initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: b.x, y: [0, b.y, window.innerHeight / 2], rotate: b.turn, opacity: [1, 1, 0] }} transition={{ duration: 3, ease: 'easeInOut' }}>
            <Heart size={b.size} fill="currentColor" color={['#D87998', '#EFA3BA', '#F4BFD0'][i % 3]} />
          </motion.span>
        ))}
      </div>}
      <BowDecoration />
      <ConfessionCard onReplay={onReplay} />
    </>
  );
}
