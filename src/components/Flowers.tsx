import { motion } from 'framer-motion';

// A small pink bouquet, drawn to match the site palette.
export default function Flowers() {
  return (
    <motion.svg viewBox="0 0 200 170" className="flowers" aria-hidden
      initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.2 }}>
      <motion.g style={{ transformOrigin: '100px 158px' }} animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
      <g stroke="#C96A8A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {/* stems */}
        <path fill="none" d="M100 158V96M100 120C86 112 78 104 74 92M100 128C114 118 122 108 126 96M100 110C96 100 94 96 92 88M100 104C104 96 106 94 108 88" />
        {/* leaves */}
        <path fill="#BFE3C9" d="M100 140C82 138 74 128 76 120C86 120 98 128 100 140ZM100 146C118 144 126 134 124 126C114 126 102 134 100 146Z" />
        {/* wrap */}
        <path fill="#FFF9F5" d="M74 138L100 158L126 138L118 128L82 128Z" />
        <path fill="none" d="M82 128L100 158L118 128" />
        {/* left tulip */}
        <path fill="#EFA3BA" d="M62 92C58 74 66 62 74 62C76 70 74 80 68 88Z" />
        <path fill="#EFA3BA" d="M74 92C70 74 74 60 84 58C87 66 84 78 78 88Z" />
        {/* right tulip */}
        <path fill="#EFA3BA" d="M138 92C142 74 134 62 126 62C124 70 126 80 132 88Z" />
        <path fill="#EFA3BA" d="M126 92C130 74 126 60 116 58C113 66 116 78 122 88Z" />
        {/* left rose */}
        <g fill="#D87998">
          <path d="M74 92C60 92 50 84 50 74C58 70 68 76 74 92Z" />
          <path d="M74 92C60 90 52 80 54 70C64 66 72 78 74 92Z" />
        </g>
        {/* right rose */}
        <g fill="#D87998">
          <path d="M126 92C140 92 150 84 150 74C142 70 132 76 126 92Z" />
          <path d="M126 92C140 90 148 80 146 70C136 66 128 78 126 92Z" />
        </g>
        {/* center peony */}
        <g fill="#F4BFD0">
          <circle cx="92" cy="82" r="10" />
          <circle cx="108" cy="82" r="10" />
          <circle cx="100" cy="74" r="10" />
          <circle cx="100" cy="88" r="9" />
        </g>
        <g fill="#D87998">
          <circle cx="96" cy="80" r="4" />
          <circle cx="104" cy="80" r="4" />
          <circle cx="100" cy="86" r="4" />
          <circle cx="100" cy="74" r="4" />
        </g>
        {/* small buds */}
        <circle cx="86" cy="70" r="6" fill="#F4BFD0" stroke="none" />
        <circle cx="114" cy="70" r="6" fill="#F4BFD0" stroke="none" />
      </g>
      </motion.g>
    </motion.svg>
  );
}
