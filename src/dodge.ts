export type Point = { x: number; y: number };
export const NO = { w: 100, h: 48 };
export const ARENA_H = 260;
const PAD = 12;
const MIN_Y = 92; // everything above this line belongs to YES, so the two can never overlap

// Try several random spots and keep the one furthest from both the pointer and the old spot.
export function dodge(width: number, from: Point, pointer: Point, random = Math.random): Point {
  let best = from, score = -1;
  for (let i = 0; i < 12; i++) {
    const p = { x: PAD + random() * Math.max(0, width - NO.w - PAD * 2), y: MIN_Y + random() * (ARENA_H - NO.h - PAD - MIN_Y) };
    const s = Math.min(Math.hypot(p.x + NO.w / 2 - pointer.x, p.y + NO.h / 2 - pointer.y), Math.hypot(p.x - from.x, p.y - from.y));
    if (s > score) { best = p; score = s; }
  }
  return best;
}
