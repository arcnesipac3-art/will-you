import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { closing, confession } from '../config';
export default function ConfessionCard({ onReplay }: { onReplay: () => void }) {
  return (
    <motion.article className="letter" initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.7, delayChildren: 0.5 } } }}>
      <h1>I'm really happy you said yes. ♡</h1>
      {[...confession, closing].map(line => (
        <motion.p key={line} variants={{ hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>{line}</motion.p>
      ))}
      <button className="pill no" onClick={onReplay}><RotateCcw size={16} aria-hidden /> Replay</button>
    </motion.article>
  );
}
