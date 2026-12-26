import type { Drawings } from '.';
import type { Point } from '../doors';
import { Board, HORIZON, shape, some, Stops, useInk } from './draw';
import { Mark, Room, Walkers } from './alone';
import { Figure, Jetty, land, Lantern, Mist, Water } from './shore';

/** The Finnish archipelago: the midnight sun by day, the northern lights by night. */

/** Where the light comes from: the sun by day, the lamp of the lighthouse by night. */
const LIGHT = 1142;

const stars = Array.from({ length: 70 }, (_, index) => {
  const [x, y, size] = [-300 + some(index) * 2200, -520 + some(index + 90) * 980, 0.7 + some(index + 31) * 1.1];
  return `M${(x - size).toFixed(1)} ${y.toFixed(1)}a${size.toFixed(1)} ${size.toFixed(1)} 0 1 0 ${(size * 2).toFixed(1)} 0a${size.toFixed(1)} ${size.toFixed(1)} 0 1 0-${(size * 2).toFixed(1)} 0`;
}).join('');

/** One curtain of northern light: rays of different heights standing on a winding line. */
const curtain = (from: number, to: number, foot: (part: number) => number, tall: number, seed: number) =>
  Array.from({ length: 30 }, (_, index) => {
    const part = index / 29;
    const x = from + (to - from) * part + (some(index + seed) - 0.5) * 24;
    const y = foot(part);
    const height = tall * (0.55 + 0.45 * Math.sin(part * 9 + seed)) + some(index * 3 + seed) * 70;
    const half = (to - from) / 34;
    return shape([x - half * 0.55 + 30, y - height], [x + half * 0.55 + 30, y - height * 0.94], [x + half, y], [x - half, y + 5]);
  }).join('');
const curtains = [
  curtain(620, 1980, (part) => 430 - Math.sin(part * 4.4 + 0.5) * 74 - part * 40, 330, 2),
  curtain(120, 1240, (part) => 318 - Math.sin(part * 3.6 + 2.4) * 60 - part * 96, 300, 5),
];

function Sky() {
  const { id, ink } = useInk();
  return (
    <Board>
      <defs>
        <radialGradient id={id('dawn')} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform={`translate(${LIGHT} 556) scale(860 430)`}>
          <Stops of={[[0, 'glow', 1], [0.12, 'glow', 0.8], [0.4, 'glow', 0.36], [1, 'glow', 0]]} />
        </radialGradient>
        {curtains.map((_, index) => (
          <linearGradient key={index} id={id(`aurora${index}`)} x1="0" y1={index ? -90 : 60} x2="0" y2={index ? 330 : 470} gradientUnits="userSpaceOnUse">
            <Stops of={[[0, 'aurora-2', 0], [0.42, 'aurora-2', 0.22], [0.82, 'aurora', 0.62], [0.95, 'aurora', 0.5], [1, 'aurora', 0]]} />
          </linearGradient>
        ))}
        <filter id={id('soft')} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="15 7" />
        </filter>
        <filter id={id('air')} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="52" />
        </filter>
      </defs>
      <g className="by-day">
        <path d="M200 100H2100V1000H200Z" fill={ink('dawn')} />
        <circle cx={LIGHT} cy="528" r="21" fill="var(--sc-wall-lit)" />
      </g>
      <g className="by-night">
        <path d={stars} fill="var(--sc-panel-rim)" opacity=".62" />
        <path d="M560 420C900 250 1300 480 2000 260V130C1500 260 1000 90 520 240Z" fill="var(--sc-aurora)" opacity=".34" filter={ink('air')} />
        {curtains.map((path, index) => (
          <path key={index} d={path} fill={ink(`aurora${index}`)} filter={ink('soft')} opacity={index ? 0.55 : 1} />
        ))}
      </g>
    </Board>
  );
}

const farShore = land([[-520, 582], [-380, 566], [-160, 572], [60, 556], [240, 566], [430, 574], [560, 582]], 9) + land([[1330, 582], [1420, 560], [1600, 548], [1810, 556], [2150, 544]], 9);
const nearerShore = land([[640, 582], [700, 575], [800, 571], [905, 576], [960, 582]], 5);
const Isles = () => (
  <Board>
    <path d={farShore} fill="color-mix(in srgb, var(--sc-structure) 34%, var(--sc-sky-3))" />
    <path d={nearerShore} fill="color-mix(in srgb, var(--sc-structure) 46%, var(--sc-sky-3))" />
  </Board>
);

/* ── The lighthouse ────────────────────────────────────── */
const rock: readonly Point[] = [[1010, 583], [1036, 573], [1070, 566], [1098, 553], [1140, 546], [1186, 548], [1222, 557], [1270, 562], [1320, 573], [1352, 583]];
const pine = (x: number, y: number, height: number) => shape([x, y - height], [x + height * 0.2, y - height * 0.45], [x + height * 0.12, y - height * 0.45], [x + height * 0.27, y], [x - height * 0.27, y], [x - height * 0.12, y - height * 0.45], [x - height * 0.2, y - height * 0.45]);
const pines = [[1204, 552, 34], [1220, 556, 46], [1240, 559, 38], [1258, 561, 28], [1074, 565, 22]].map(([x, y, height]) => pine(x, y, height)).join('');

/** 100 units from the rock to the lantern room, standing on 0 / 0. */
export function Lighthouse() {
  const { id, ink } = useInk();
  return (
    <>
      <defs>
        <linearGradient id={id('tower')} x1="-12" x2="12" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'wall-lit'], [0.45, 'wall'], [1, 'tower-shade']]} />
        </linearGradient>
        <linearGradient id={id('band')} x1="-12" x2="12" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'red'], [0.5, 'red'], [1, 'red-shade']]} />
        </linearGradient>
      </defs>
      <path d="M-11.5 2L-7.6-88H7.6L11.5 2Z" fill={ink('tower')} />
      <path d="M-10.1-31L-8.9-59H8.9L10.1-31Z" fill={ink('band')} />
      <path d="M-11-88H11V-91.5H-11ZM-9-104H9V-105.6H-9Z" fill="var(--sc-structure)" />
      <path d="M-5.4-91.5H5.4V-104H-5.4Z" fill="var(--sc-glow)" />
      <path d="M-7-104.5L0-114L7-104.5Z" fill={ink('band')} />
      <path d="M-1.2-14H1.2V-20H-1.2ZM-1-70H1V-75H-1Z" fill="var(--sc-structure)" />
    </>
  );
}

const Island = () => (
  <Board>
    <path d={pines} fill="color-mix(in srgb, var(--sc-structure) 78%, var(--sc-sky-3))" />
    <g transform={`translate(${LIGHT} 550) scale(1.5)`}>
      <Lighthouse />
    </g>
    <path d={land(rock, 4)} fill="color-mix(in srgb, var(--sc-structure) 84%, var(--sc-sky-3))" />
    <path d={land(rock.map(([x, y]) => [x - 5, y + 7] as Point), 4)} fill="var(--sc-structure)" opacity=".55" />
  </Board>
);

/** The lamp of the lighthouse: a glow, and a beam that hangs in the air at night. */
function Lamp() {
  const { id, ink } = useInk();
  return (
    <Board>
      <defs>
        <radialGradient id={id('lamp')} cx={LIGHT} cy="403" r="120" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'glow', 0.95], [0.1, 'glow', 0.5], [0.4, 'glow', 0.14], [1, 'glow', 0]]} />
        </radialGradient>
        <linearGradient id={id('beam')} x1={LIGHT} x2={LIGHT - 760} y1="403" y2="360" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'glow', 0.36], [0.3, 'glow', 0.13], [1, 'glow', 0]]} />
        </linearGradient>
      </defs>
      <circle cx={LIGHT} cy="403" r="120" fill={ink('lamp')} opacity="var(--sc-lamp, 1)" />
      <path className="by-night" d={`M${LIGHT} 401L${LIGHT - 760} 318V402L${LIGHT} 405Z`} fill={ink('beam')} />
    </Board>
  );
}

const Sea = () => (
  <Water shine={LIGHT}>
    {/* The island and its tower, upside down in still water. */}
    <g transform={`translate(${LIGHT} 584) scale(1.5 -1.18)`} opacity=".2">
      <Lighthouse />
    </g>
    <path d={shape([1010, 580], [1352, 580], [1290, 606], [1180, 616], [1060, 602])} fill="var(--sc-structure)" opacity=".34" />
  </Water>
);

/* ── What is near ──────────────────────────────────────── */
const reed = (x: number, foot: number, tall: number, bend: number) =>
  `M${x} ${foot}Q${x + bend * 0.2} ${foot - tall * 0.6} ${x + bend} ${foot - tall}`;
const plume = (x: number, foot: number, tall: number, bend: number) => {
  const [tx, ty] = [x + bend, foot - tall];
  return `M${tx} ${ty - 26}C${tx + 9} ${ty - 8} ${tx + 6} ${ty + 22} ${tx - bend * 0.06} ${ty + 38}C${tx - 9} ${ty + 20} ${tx - 7} ${ty - 6} ${tx} ${ty - 26}Z`;
};
const bed = Array.from({ length: 46 }, (_, index) => {
  const left = index < 20;
  const x = left ? -120 + some(index) * 270 : 1450 + some(index) * 300;
  return [Math.round(x), 1180, Math.round(260 + some(index + 60) * 190), Math.round((some(index + 23) - 0.3) * 90)] as const;
});
const Reeds = () => (
  <Board>
    <path d={bed.map((each) => reed(...each)).join('')} stroke="var(--sc-structure)" strokeWidth="4.5" strokeLinecap="round" />
    <path d={bed.filter((_, index) => index % 3 === 0).map((each) => plume(...each)).join('')} fill="color-mix(in srgb, var(--sc-structure) 72%, var(--sc-glow))" />
  </Board>
);

/* ── Pictures outside the walk ─────────────────────────── */

/** The end: two people at the end of the jetty, the lighthouse across the water. */
function End() {
  const { id, ink } = useInk();
  return (
    <Board>
      <defs>
        <linearGradient id={id('air')} x1="0" y1="-520" x2="0" y2={HORIZON} gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'sky-1'], [0.42, 'sky-2'], [0.78, 'sky-3'], [1, 'sky-4']]} />
        </linearGradient>
      </defs>
      <path d={`M-1200-1400H2800V${HORIZON}H-1200Z`} fill={ink('air')} />
      <Sky />
      <Isles />
      <Island />
      <Sea />
      <Lamp />
      <Walkers />
    </Board>
  );
}

export const original: Drawings = {
  layers: [
    { id: 'sky', art: Sky, z: 60, at: 2 },
    { id: 'isles', art: Isles, z: 34, at: 2 },
    { id: 'island', art: Island, z: 16, at: 2 },
    { id: 'water', art: Sea, z: 15.9, at: 2 },
    { id: 'lamp', art: Lamp, z: 15.8, at: 2, life: 'swell' },
    { id: 'mist', art: Mist, z: 13, at: 2, detail: true, life: 'drift' },
    { id: 'jetty', art: Jetty, z: 8, at: 2 },
    { id: 'figure', art: Figure, z: 8, at: 2 },
    { id: 'lantern', art: Lantern, z: 7.98, at: 2, life: 'pulse' },
    { id: 'reeds', art: Reeds, z: 5.6, at: 2, front: true, detail: true, shown: [0.92, 1.7, 98, 99] },
  ],
  pictures: { end: End, mark: Mark, room: Room },
};
