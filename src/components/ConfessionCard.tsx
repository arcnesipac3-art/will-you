import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import Flowers from './Flowers';
import { phrase } from '../config';
export default function ConfessionCard({ onReplay }: { onReplay: () => void }) {
  return (
    <motion.article className="letter" initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.7, delayChildren: 0.5 } } }}>
      <Flowers />
      <h1>{phrase}</h1>
      <button className="pill no" onClick={onReplay}><RotateCcw size={16} aria-hidden /> Replay</button>
    </motion.article>
  );
}
