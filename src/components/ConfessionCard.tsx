import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { closing, confession, ideas, ideasTitle } from '../config';
export default function ConfessionCard({ onReplay }: { onReplay: () => void }) {
  return (
    <motion.article className="letter" initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.7, delayChildren: 0.5 } } }}>
      <h1>You just made my whole year. ♡</h1>
      {[...confession, closing].map(line => (
        <motion.p key={line} variants={{ hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>{line}</motion.p>
      ))}
      <motion.h2 className="ideas-title" variants={{ hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>{ideasTitle}</motion.h2>
      <motion.ul className="ideas" variants={{ show: { transition: { staggerChildren: 0.35 } } }}>
        {ideas.map(idea => (
          <motion.li key={idea.title} variants={{ hide: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
            <strong>{idea.title}</strong>
            <span>{idea.text}</span>
          </motion.li>
        ))}
      </motion.ul>
      <button className="pill no" onClick={onReplay}><RotateCcw size={16} aria-hidden /> Replay</button>
    </motion.article>
  );
}
