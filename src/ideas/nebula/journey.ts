import type { Place } from './layouts';

type Dot = {
  /** Where it is now, and how fast it goes. */
  x: number; y: number; r: number; alpha: number; tint: number; vx: number; vy: number;
  /** Where its last journey began, and the speed it had at that moment. */
  from: { x: number; y: number; r: number; alpha: number; tint: number; vx: number; vy: number };
};

const TRAVEL = 1.15;
/** Seconds in which a dot that is called back in the middle of its way loses its old speed. */
const CARRY = 0.7;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const part = (time: number, whole: number) => Math.min(1, Math.max(0, time / whole));
/** Leaves gently and takes its time to arrive. */
const pace = (k: number) => 1 - (1 - k * k * (3 - 2 * k)) ** 1.7;

/** The same dots, from one layout to the next. */
export function startJourney(places: readonly Place[]) {
  const dots: Dot[] = places.map(({ x, y, r, alpha, tint }) => {
    const here = { x, y, r, alpha, tint, vx: 0, vy: 0 };
    return { ...here, from: here };
  });
  let began = -Infinity;

  return {
    dots,
    leave(now: number) {
      began = now;
      for (const dot of dots) {
        const { x, y, r, alpha, tint, vx, vy } = dot;
        dot.from = { x, y, r, alpha, tint, vx, vy };
      }
    },
    /** Moves every dot towards its place. `drift` is the small restlessness of a dot, in pixels. True while one is on its way. */
    travel(to: readonly Place[], now: number, step: number, still: boolean, turn: 1 | -1, drift: (dot: number) => [number, number]) {
      // The clock starts again when the visitor switches motion off or on: everything has arrived.
      if (now < began) began = -Infinity;
      let going = false;
      dots.forEach((dot, index) => {
        const [place, { from }] = [to[index], dot];
        const gone = still ? 1 : part(now - began - place.wait, TRAVEL);
        const slowing = still ? 1 : part(now - began, CARRY);
        going ||= gone < 1 || slowing < 1;
        const k = pace(gone);
        const [restX, restY] = drift(index);
        const [dx, dy] = [place.x + restX - from.x, place.y + restY - from.y];
        // Every path bends to the same side, and a long one not more than a short one could.
        const bend = (4 * k * (1 - k) * Math.min(Math.hypot(dx, dy) * 0.16, 28) * turn) / (Math.hypot(dx, dy) || 1);
        const carry = CARRY * slowing * (1 - slowing) ** 2;
        const x = from.x + dx * k + dy * bend + from.vx * carry;
        const y = from.y + dy * k - dx * bend + from.vy * carry;
        dot.vx = still ? 0 : (x - dot.x) / step;
        dot.vy = still ? 0 : (y - dot.y) / step;
        dot.x = x;
        dot.y = y;
        dot.r = mix(from.r, place.r, k);
        dot.alpha = mix(from.alpha, place.alpha, k);
        dot.tint = mix(from.tint, place.tint, k);
      });
      return going;
    },
  };
}
export type Journey = ReturnType<typeof startJourney>;
