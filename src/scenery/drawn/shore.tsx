import type { ReactNode } from 'react';
import type { Point } from '../doors';
import { Board, curve, HORIZON, shape, some, Stops, useInk } from './draw';

/** What every world has: calm water, a way that leads out over it, and someone walking ahead with a lantern. */

/* ── The way ───────────────────────────────────────────── */
/** The way starts under your feet and ends far out on the water. A distance of 1 is the foot of the board. */
const TOWARD = 1006;
const NEAR = { middle: 1186, half: 330, drop: 420 };
const END = 12.5;
const at = (distance: number, across: number): Point => [
  TOWARD + (NEAR.middle - TOWARD + across * NEAR.half) / distance,
  HORIZON + NEAR.drop / distance,
];

const planks = (() => {
  const rows: number[] = [];
  for (let distance = 0.42; distance < END; distance += 0.092) rows.push(distance);
  return rows;
})();
const deck = shape(at(0.4, -1), at(END, -1), at(END, 1), at(0.4, 1));
const tone = (keep: (index: number) => boolean) =>
  planks.flatMap((from, index) => (from < 5 && keep(index) ? [shape(at(from, -1), at(from + 0.092, -1), at(from + 0.092, 1), at(from, 1))] : [])).join('');
const worn = tone((index) => some(index) > 0.62);
const dark = tone((index) => some(index + 40) > 0.8);
/** The gaps between the planks. Further out they are too fine to see. */
const gaps = planks.filter((distance) => distance < 5).map((distance) => shape(at(distance, -1), at(distance + 0.011, -1), at(distance + 0.011, 1), at(distance, 1))).join('');
const posts = [0.62, 0.95, 1.4, 2, 2.9, 4.2, 6.2, 9.2, 12.3].flatMap((distance) =>
  [-1.03, 1.03].map((side) => {
    const [x, y] = at(distance, side);
    const width = 21 / distance;
    return { side, top: shape([x - width, y - 58 / distance], [x + width, y - 58 / distance], [x + width, y], [x - width, y]), foot: shape([x - width, y], [x + width, y], [x + width * 0.9, y + 120 / distance], [x - width * 0.9, y + 120 / distance]) };
  }),
);

/** A jetty of worn planks, from under your feet to far out on the water. */
export function Jetty() {
  const { id, ink } = useInk();
  return (
    <Board>
      <defs>
        <linearGradient id={id('deck')} x1="0" y1={HORIZON + 30} x2="0" y2="1000" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'deck-far'], [0.3, 'deck'], [1, 'deck-near']]} />
        </linearGradient>
        <linearGradient id={id('foot')} x1="0" y1={HORIZON + 30} x2="0" y2="1000" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'structure', 0.5], [1, 'structure', 0.2]]} />
        </linearGradient>
      </defs>
      {/* Its shadow on the water, then the side that faces you. */}
      <path d={shape(at(0.4, -1.42), at(END, -1.42), at(END, 1), at(0.4, 1))} fill="var(--sc-shadow)" opacity=".34" />
      {posts.map(({ foot }) => <path key={foot} d={foot} fill={ink('foot')} />)}
      <path d={shape(at(0.4, -1.12), at(END, -1.12), at(END, 1), at(0.4, 1))} transform="translate(0 7)" fill="var(--sc-structure)" />
      <path d={deck} fill={ink('deck')} />
      <path d={worn} fill="var(--sc-wall-lit)" opacity=".13" />
      <path d={dark} fill="var(--sc-structure)" opacity=".16" />
      <path d={gaps} fill="var(--sc-structure)" opacity=".7" />
      {posts.map(({ top, side }) => <path key={top} d={top} fill={side < 0 ? 'var(--sc-structure)' : 'var(--sc-structure-lit)'} />)}
    </Board>
  );
}

/* ── Who walks ahead ───────────────────────────────────── */
/** Someone in a long red coat, seen from behind. 100 units tall, standing on 0 / 0. */
export const Walker = ({ lantern = true, coat = 'red' }: { lantern?: boolean; coat?: 'red' | 'structure' }) => (
  <>
    <path d="M-9-34L-11 0H-4L-1-30L3 0H10L9-36Z" fill="var(--sc-structure)" />
    <path d="M-6-82C-13-80-15-70-16-58L-19-24C-12-19 12-19 19-24L15-60C14-72 11-80 5-82Z" fill={`var(--sc-${coat})`} />
    <path d="M4-82C11-80 14-72 15-60L19-24C14-21 9-20 4-20Z" fill={`var(--sc-${coat}-shade, var(--sc-shadow))`} opacity=".75" />
    <circle cx="0" cy="-91" r="8.6" fill="var(--sc-structure)" />
    {lantern && (
      <>
        <path d="M13-70L24-48L20-45L9-62Z" fill={`var(--sc-${coat}-shade, var(--sc-shadow))`} />
        <path d="M22-46V-40M17-40H27V-26H17Z" stroke="var(--sc-structure)" strokeWidth="2" fill="var(--sc-glow)" />
      </>
    )}
  </>
);

const [footX, footY] = at(5.2, -0.06);
export const Figure = () => (
  <Board>
    <ellipse cx={footX - 6} cy={footY + 2} rx="30" ry="3.4" fill="var(--sc-shadow)" opacity=".7" />
    <g transform={`translate(${footX.toFixed(1)} ${footY.toFixed(1)}) scale(.9)`}>
      <Walker />
    </g>
  </Board>
);

/** The light of the lantern, on its own so that it can breathe. */
export function Lantern() {
  const { id, ink } = useInk();
  const [x, y] = [footX + 20, footY - 30];
  return (
    <Board>
      <defs>
        <radialGradient id={id('glow')} cx={x} cy={y} r="78" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'glow', 0.95], [0.12, 'glow', 0.5], [0.45, 'glow', 0.14], [1, 'glow', 0]]} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r="78" fill={ink('glow')} opacity="var(--sc-lamp, 1)" />
    </Board>
  );
}

/* ── The water ─────────────────────────────────────────── */
const ripples = Array.from({ length: 34 }, (_, index) => {
  const distance = 1.05 + index * index * 0.012 + some(index) * 0.4;
  const y = HORIZON + 440 / distance;
  const middle = -300 + some(index + 7) * 2200;
  const half = (180 + some(index + 19) * 420) / Math.sqrt(distance);
  return `M${(middle - half).toFixed(0)} ${y.toFixed(1)}q${half.toFixed(0)} ${(3 / distance).toFixed(1)} ${(half * 2).toFixed(0)} 0`;
}).join('');

/** Broken light on the water under whatever shines at `x`: narrow at the horizon, wide at your feet. */
export const glitter = (x: number, count = 26) =>
  Array.from({ length: count }, (_, index) => {
    const y = HORIZON + 4 + index * index * 0.52;
    const half = 10 + index * 3.6 * (0.55 + some(index + 3));
    const middle = x + (some(index + 11) - 0.5) * index * 3.2;
    const thick = 1.2 + index * 0.19;
    return `M${(middle - half).toFixed(1)} ${y.toFixed(1)}q${half.toFixed(1)}-${thick.toFixed(1)} ${(half * 2).toFixed(1)} 0q-${half.toFixed(1)} ${thick.toFixed(1)}-${(half * 2).toFixed(1)} 0Z`;
  }).join('');

/** Calm water to the horizon, with the light of `shine` on it. */
export function Water({ shine, children }: { shine: number; children?: ReactNode }) {
  const { id, ink } = useInk();
  return (
    <Board>
      <defs>
        <linearGradient id={id('water')} x1="0" y1={HORIZON} x2="0" y2="1040" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'sky-3'], [0.05, 'water-1'], [1, 'water-2']]} />
        </linearGradient>
        <radialGradient id={id('path')} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform={`translate(${shine} ${HORIZON}) scale(300 330)`}>
          <Stops of={[[0, 'glow', 0.62], [0.5, 'glow', 0.16], [1, 'glow', 0]]} />
        </radialGradient>
      </defs>
      <path d={`M-900 ${HORIZON}H2500V1700H-900Z`} fill={ink('water')} />
      {children}
      <path d={`M${shine - 320} ${HORIZON}h640v340h-640Z`} fill={ink('path')} />
      <path d={ripples} stroke="var(--sc-sky-3)" strokeOpacity=".32" strokeWidth="1.6" />
      <path d={glitter(shine)} fill="var(--sc-glow)" opacity=".62" />
    </Board>
  );
}

/** Low land far away, already the colour of the air. */
export function land(points: readonly Point[], rough = 5) {
  const top = points.flatMap(([x, y], index): Point[] => {
    const next = points[index + 1];
    if (!next) return [[x, y]];
    return Array.from({ length: 5 }, (_, step) => {
      const part = step / 5;
      return [x + (next[0] - x) * part, y + (next[1] - y) * part - (step ? some(index * 9 + step) * rough : 0)] as Point;
    });
  });
  return `${curve(top)}V${HORIZON + 2}H${points[0][0]}Z`;
}

/** Morning haze over the water. */
export function Mist() {
  const { id, ink } = useInk();
  return (
    <Board>
      <defs>
        <radialGradient id={id('mist')}>
          <Stops of={[[0, 'sky-4', 0.6], [0.5, 'sky-4', 0.24], [1, 'sky-4', 0]]} />
        </radialGradient>
      </defs>
      <ellipse cx="420" cy="586" rx="760" ry="26" fill={ink('mist')} />
      <ellipse cx="1480" cy="592" rx="620" ry="20" fill={ink('mist')} />
      <ellipse cx="900" cy="612" rx="560" ry="13" fill={ink('mist')} />
    </Board>
  );
}
