import { useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ARENA_H, NO, dodge, type Point } from '../dodge';
import { teases } from '../config';

// Owns the play area so it can watch the pointer approaching. YES is passed in as a child.
export default function NoButton({ children }: { children: ReactNode }) {
  const arena = useRef<HTMLDivElement>(null);
  const last = useRef(0);
  const [width, setWidth] = useState(0);
  const [spot, setSpot] = useState<Point | null>(null);
  const [count, setCount] = useState(0);

  useLayoutEffect(() => {
    const el = arena.current!;
    const watch = new ResizeObserver(() => { setWidth(el.clientWidth); setSpot(null); });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const pos = spot ?? { x: (width - NO.w) / 2, y: 100 };
  const local = (e: { clientX: number; clientY: number }) => {
    const r = arena.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const escape = (pointer: Point) => {
    if (Date.now() - last.current < 220) return;
    last.current = Date.now();
    setSpot(dodge(width, pos, pointer));
    setCount(c => c + 1);
  };
  const approach = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const p = local(e);
    if (Math.abs(p.x - pos.x - NO.w / 2) < NO.w / 2 + 40 && Math.abs(p.y - pos.y - NO.h / 2) < NO.h / 2 + 40) escape(p);
  };

  return (
    <>
      <div className="bubble-slot" aria-live="polite">
        {count > 0 && (
          <motion.span key={count} className="bubble" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            {teases[(count - 1) % teases.length]}
          </motion.span>
        )}
      </div>
      <div ref={arena} className="arena" style={{ height: ARENA_H }} onPointerMove={approach}>
        {children}
        {width > 0 && (
          <motion.button className="pill no" style={{ width: NO.w, height: NO.h }} initial={false} animate={pos}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onPointerEnter={e => escape(local(e))}
            onPointerDown={e => { e.preventDefault(); escape(local(e)); }}
            onClick={() => escape({ x: pos.x + NO.w / 2, y: pos.y + NO.h / 2 })}>
            No
          </motion.button>
        )}
      </div>
    </>
  );
}
