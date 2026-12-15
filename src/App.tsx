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
  const [opened, setOpened] = useState(false);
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
          <motion.section key={yes ? 'yes' : opened ? 'ask' : 'intro'} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            {yes ? <Celebration onReplay={() => setYes(false)} /> : opened ? (
              <>
                <BowDecoration />
                <h1>May I court you?</h1>
                <p>I couldn't say it out loud, so I wrote it down and built it a home.</p>
                <NoButton><YesButton onClick={celebrate} /></NoButton>
              </>
            ) : (
              <>
                <h1 className="intro-title">Hi. It's me.</h1>
                <p className="intro-text">I've kept something to myself for a while now, and I finally put it all in one place — for you.</p>
                <button className="pill intro-open" onClick={() => setOpened(true)}>Take a look</button>
              </>
            )}
          </motion.section>
        </AnimatePresence>
      </main>
      <footer>made with a little code</footer>
    </MotionConfig>
  );
}
