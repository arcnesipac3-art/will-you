import { motion } from 'framer-motion';
export default function YesButton({ onClick }: { onClick: () => void }) {
  return <motion.button className="pill yes" onClick={onClick} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>YES! ♡</motion.button>;
}
