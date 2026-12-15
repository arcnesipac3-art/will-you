import { useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import BowDecoration from './components/BowDecoration';
import Celebration from './components/Celebration';
import FloatingHearts from './components/FloatingHearts';
import NoButton from './components/NoButton';
import YesButton from './components/YesButton';

export default function App() {
  const [yes, setYes] = useState(false);
  const [sound, setSound] = useState(true);
  const audio = useRef<AudioContext | null>(null);
  const celebrate = () => {
    setYes(true);
    if (!sound) return;
    try {
      const c = (audio.current ??= new AudioContext());
      void c.resume();
      [523, 659, 784, 1047].forEach((f, i) => {
        const o = c.createOscillator(), v = c.createGain(), t = c.currentTime + i * 0.14;
        o.frequency.value = f;
        v.gain.setValueAtTime(0.08, t);
        v.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
        o.connect(v).connect(c.destination);
        o.start(t); o.stop(t + 0.8);
      });
    } catch { /* the page works without audio */ }
  };
  return (
    <MotionConfig reducedMotion="user">
      <FloatingHearts count={yes ? 24 : 14} />
      <button className="sound" onClick={() => { setSound(s => !s); void audio.current?.close(); audio.current = null; }} aria-label={sound ? 'Mute celebration sound' : 'Unmute celebration sound'}>
        {sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>
      <main>
        <AnimatePresence mode="wait">
          <motion.section key={String(yes)} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            {yes ? <Celebration onReplay={() => setYes(false)} /> : (
              <>
                <BowDecoration />
                <h1>Will you be mine? ♡</h1>
                <p>I've been wanting to ask you something...</p>
                <NoButton><YesButton onClick={celebrate} /></NoButton>
              </>
            )}
          </motion.section>
        </AnimatePresence>
      </main>
      <footer>made with love &amp; a little bit of code ୨୧</footer>
    </MotionConfig>
  );
}
