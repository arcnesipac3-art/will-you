import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { ideas, ideasTitle, phrase } from '../config';
export default function ConfessionCard({ onReplay }: { onReplay: () => void }) {
  return (
    <motion.article className="letter" initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.7, delayChildren: 0.5 } } }}>
      <h1>{phrase}</h1>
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
