import type { ComponentType } from 'react';
import type { Drawings } from '.';
import type { Point } from '../doors';
import { Board, HORIZON, shape, some, Stops, useInk } from './draw';
import { Mark, Room, Walkers } from './alone';
import { Figure, Jetty, land, Lantern, Mist, Water } from './shore';

/** The other worlds until their own scenery is made: the same water and the same way, under their own sky. */

const dots = Array.from({ length: 80 }, (_, index) => {
  const [x, y, size] = [-300 + some(index + 5) * 2200, -520 + some(index + 80) * 1000, 0.7 + some(index + 17) * 1.2];
  return `M${(x - size).toFixed(1)} ${y.toFixed(1)}a${size.toFixed(1)} ${size.toFixed(1)} 0 1 0 ${(size * 2).toFixed(1)} 0a${size.toFixed(1)} ${size.toFixed(1)} 0 1 0-${(size * 2).toFixed(1)} 0`;
}).join('');
const Stars = () => <path className="by-night" d={dots} fill="var(--sc-panel-rim)" opacity=".55" />;

/** Light that rises from behind the horizon at `x`. */
function Dawn({ x, strength = 0.7 }: { x: number; strength?: number }) {
  const { id, ink } = useInk();
  return (
    <>
      <defs>
        <radialGradient id={id('dawn')} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform={`translate(${x} ${HORIZON}) scale(780 400)`}>
          <Stops of={[[0, 'glow', strength], [0.3, 'glow', strength * 0.42], [1, 'glow', 0]]} />
        </radialGradient>
      </defs>
      <path d="M200 100H2100V1000H200Z" fill={ink('dawn')} />
    </>
  );
}

/** Clouds of coloured dust, and one bright young star among them. */
function NebulaSky() {
  const { id, ink } = useInk();
  return (
    <Board>
      <defs>
        <filter id={id('soft')} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
      </defs>
      <Stars />
      <g filter={ink('soft')}>
        <path d="M760 60C960-60 1300 40 1420 210C1540 380 1300 470 1150 400C1000 330 880 420 800 300C740 210 660 120 760 60Z" fill="var(--sc-aurora)" opacity=".42" />
        <path d="M1180 120C1300 60 1500 160 1500 290C1490 400 1320 380 1240 300C1170 240 1090 170 1180 120Z" fill="var(--sc-glow)" opacity=".3" />
      </g>
      <Dawn x={1150} strength={0.5} />
      <circle cx="1206" cy="250" r="7" fill="var(--sc-wall-lit)" />
      <path d="M1206 176V324M1132 250H1280" stroke="var(--sc-glow)" strokeWidth="1.4" opacity=".7" />
    </Board>
  );
}

/** A city of printed blocks, leaning as if drawn in a hurry. */
const city = Array.from({ length: 15 }, (_, index) => {
  const x = 960 + index * 46;
  const height = 60 + some(index + 2) * 250 * Math.sin((index + 2) / 6.2);
  return shape([x, HORIZON + 2], [x + 9, HORIZON - height], [x + 46, HORIZON - height - 10], [x + 42, HORIZON + 2]);
}).join('');
const MultiverseSky = () => (
  <Board>
    <Stars />
    <Dawn x={1120} />
    <circle cx="1130" cy="430" r="128" fill="var(--sc-red)" opacity=".9" />
    <circle cx="1144" cy="424" r="128" stroke="var(--sc-glow)" strokeWidth="3" opacity=".8" />
  </Board>
);
const City = () => (
  <Board>
    <path d={city} fill="color-mix(in srgb, var(--sc-structure) 88%, var(--sc-sky-3))" />
  </Board>
);

/** A tower grown around a crystal that lights the valley. */
const HextechSky = () => (
  <Board>
    <Stars />
    <Dawn x={1150} strength={0.8} />
  </Board>
);
const Spire = () => (
  <Board>
    <path d={shape([1088, 582], [1112, 430], [1104, 340], [1130, 300], [1172, 300], [1198, 340], [1190, 430], [1214, 582])} fill="color-mix(in srgb, var(--sc-structure) 88%, var(--sc-sky-3))" />
    <path d={shape([1151, 168], [1178, 232], [1151, 312], [1124, 232])} fill="var(--sc-glow)" />
    <path d={shape([1151, 168], [1178, 232], [1151, 312])} fill="var(--sc-structure-lit)" opacity=".55" />
    <path d={land([[820, 582], [900, 560], [1010, 566], [1090, 548], [1230, 552], [1330, 568], [1450, 582]])} fill="color-mix(in srgb, var(--sc-structure) 78%, var(--sc-sky-3))" />
  </Board>
);

/** A thread that hangs from the sky, and the slow disc it is tied to. */
const TrisolarisSky = () => (
  <Board>
    <Stars />
    <Dawn x={1140} strength={0.75} />
    <path d="M1140-900V580" stroke="var(--sc-structure-lit)" strokeWidth="2.4" />
    <ellipse cx="1140" cy="236" rx="196" ry="22" stroke="var(--sc-structure-lit)" strokeWidth="5" opacity=".8" />
    <path d={shape([1126, 200], [1154, 200], [1150, 274], [1130, 274])} fill="var(--sc-structure)" />
  </Board>
);
const far = land([[-520, 582], [-300, 560], [60, 552], [300, 566], [560, 582]] as Point[], 8) + land([[1290, 582], [1420, 562], [1640, 546], [2150, 540]] as Point[], 8);
const Shore = () => (
  <Board>
    <path d={far} fill="color-mix(in srgb, var(--sc-structure) 38%, var(--sc-sky-3))" />
  </Board>
);

function world(Sky: ComponentType, shine: number, Subject?: ComponentType): Drawings {
  const Sea = () => <Water shine={shine} />;
  const End = () => {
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
        <Shore />
        {Subject && <Subject />}
        <Sea />
        <Walkers />
      </Board>
    );
  };
  return {
    layers: [
      { id: 'sky', art: Sky, z: 60, at: 2 },
      { id: 'shore', art: Shore, z: 34, at: 2 },
      ...(Subject ? [{ id: 'subject', art: Subject, z: 16, at: 2 }] : []),
      { id: 'water', art: Sea, z: 15.9, at: 2 },
      { id: 'mist', art: Mist, z: 13, at: 2, detail: true, life: 'drift' as const },
      { id: 'jetty', art: Jetty, z: 8, at: 2 },
      { id: 'figure', art: Figure, z: 8, at: 2 },
      { id: 'lantern', art: Lantern, z: 7.98, at: 2, life: 'pulse' as const },
    ],
    pictures: { end: End, mark: Mark, room: Room },
  };
}

export const nebula = world(NebulaSky, 1190);
export const multiverse = world(MultiverseSky, 1130, City);
export const hextech = world(HextechSky, 1150, Spire);
export const trisolaris = world(TrisolarisSky, 1140);
