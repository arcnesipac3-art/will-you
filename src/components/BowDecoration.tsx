import { motion } from 'framer-motion';
export default function BowDecoration() {
  return (
    <motion.svg viewBox="0 0 160 110" className="bow" aria-hidden animate={{ rotate: [-3, 3, -3], y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
      <g stroke="#D87998" strokeWidth="2.5" strokeLinejoin="round">
        <path fill="#EFA3BA" d="M72 48L50 102L62 96L70 106L82 54ZM88 48L110 102L98 96L90 106L78 54Z" />
        <path fill="#F9DCE5" d="M78 44C52 6 14 8 16 40S56 74 78 52ZM82 44C108 6 146 8 144 40S104 74 82 52Z" />
        <path fill="none" d="M70 45Q45 28 32 36M90 45Q115 28 128 36" />
        <path fill="#D87998" d="M80 62C58 48 66 30 80 42C94 30 102 48 80 62Z" />
      </g>
    </motion.svg>
  );
}
