'use client';

import { useId } from 'react';
import { doors } from '@/scenery/doors';
import { WORLDS } from '@/worlds/registry';
import type { WorldId } from '@/worlds/types';
import './space.css';

/**
 * The walls you start in front of. They are drawn, and all of them are in the page itself, so
 * the first paint is right for every world; the stylesheet shows the active one.
 *
 * face: the near side of the wall, with its floor and the frame of the opening. reveal: the far
 * edge of its thickness. spill: the light that falls in. Each fills a box of 800 × 850, and the
 * wall runs on past every edge of the screen.
 */
export type Part = 'face' | 'reveal' | 'spill';

const box = (x: number, y: number, width: number, height: number) => `M${x} ${y}h${width}v${height}h${-width}Z`;
/** How far the wall runs. The reveal only fills the hole. */
const REACH = { face: box(-3600, -3000, 8000, 7000), reveal: box(-260, -260, 1320, 1320) };

type Ink = { id: (name: string) => string; ink: (name: string) => string };

/** The frame each world gives its opening. */
const frames: Record<WorldId, (ink: Ink) => React.ReactNode> = {
  /* One precise line, a hand's width from the edge. It comes out of the floor. */
  original: () => (
    <>
      <path d="M114 790V402A286 286 0 0 1 686 402V790" stroke="var(--sc-trim-1)" strokeWidth="3.5" />
      <path d={doors.original.path} stroke="var(--sc-wall-foot)" strokeWidth="5" />
    </>
  ),
  /* Two orbits, with something small on each. */
  nebula: () => (
    <>
      <path d={doors.nebula.path} stroke="var(--sc-trim-1)" strokeWidth="26" opacity=".18" />
      <path d={doors.nebula.path} stroke="var(--sc-trim-1)" strokeWidth="7" />
      <g strokeWidth="2.5">
        <ellipse cx="400" cy="432" rx="432" ry="178" transform="rotate(-24 400 432)" stroke="var(--sc-trim-1)" opacity=".7" />
        <ellipse cx="400" cy="432" rx="396" ry="150" transform="rotate(32 400 432)" stroke="var(--sc-trim-2)" opacity=".7" />
      </g>
      <circle cx="795" cy="256" r="22" fill="var(--sc-trim-3)" opacity=".25" />
      <circle cx="795" cy="256" r="9" fill="var(--sc-trim-3)" />
      <circle cx="64" cy="222" r="18" fill="var(--sc-trim-2)" opacity=".25" />
      <circle cx="64" cy="222" r="7" fill="var(--sc-trim-2)" />
    </>
  ),
  /* Printed three times, a little out of register. */
  multiverse: ({ id, ink }) => (
    <>
      <defs>
        <pattern id={id('d')} width="19" height="19" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="9.5" cy="9.5" r="4.4" fill="var(--sc-trim-3)" />
        </pattern>
        <radialGradient id={id('m')} cx="770" cy="400" r="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={id('q')} maskUnits="userSpaceOnUse" x="100" y="-400" width="1100" height="1190">
          <path d={box(100, -400, 1100, 1190)} fill={ink('m')} />
        </mask>
      </defs>
      <path d={box(100, -400, 1100, 1190)} fill={ink('d')} mask={ink('q')} opacity=".8" />
      <path d={doors.multiverse.path} stroke="var(--sc-trim-2)" strokeWidth="50" transform="translate(-13 8)" />
      <path d={doors.multiverse.path} stroke="var(--sc-trim-1)" strokeWidth="50" transform="translate(13 -8)" />
      <path d={doors.multiverse.path} stroke="var(--sc-structure)" strokeWidth="54" />
      <path d={doors.multiverse.path} stroke="var(--sc-panel-rim)" strokeWidth="38" />
      <path d={doors.multiverse.path} stroke="var(--sc-structure)" strokeWidth="14" />
    </>
  ),
  /* A band of brass, six bolts, and the light of the core along the edge. */
  hextech: ({ id, ink }) => (
    <>
      <defs>
        <linearGradient id={id('h')} x1="110" x2="690" y1="110" y2="750" gradientUnits="userSpaceOnUse">
          <stop stopColor="color-mix(in srgb, var(--sc-trim-1) 62%, white)" />
          <stop offset=".3" stopColor="var(--sc-trim-1)" />
          <stop offset=".62" stopColor="var(--sc-trim-2)" />
          <stop offset="1" stopColor="var(--sc-trim-1)" />
        </linearGradient>
      </defs>
      <path d={doors.hextech.path} stroke="var(--sc-shadow)" strokeWidth="92" opacity=".22" transform="translate(6 9)" />
      <path d={doors.hextech.path} stroke={ink('h')} strokeWidth="82" strokeLinejoin="miter" />
      <path d={doors.hextech.path} stroke="var(--sc-structure)" strokeWidth="32" strokeLinejoin="miter" opacity=".8" />
      <path d={doors.hextech.path} stroke={ink('h')} strokeWidth="26" strokeLinejoin="miter" />
      <path d={doors.hextech.path} stroke="var(--sc-trim-3)" strokeWidth="9" strokeLinejoin="miter" />
      {[[400, 81], [702, 256], [702, 604], [400, 779], [98, 604], [98, 256]].map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r="9" fill="var(--sc-structure)" stroke="var(--sc-trim-1)" strokeWidth="3" />
      ))}
    </>
  ),
  /* The ring of an instrument, and the three bodies it has given up on. */
  trisolaris: () => (
    <>
      <circle cx="400" cy="450" r="288" stroke="var(--sc-trim-2)" strokeWidth="8" />
      <circle cx="400" cy="450" r="338" stroke="var(--sc-ink-soft)" strokeWidth="1.6" opacity=".7" />
      <circle cx="400" cy="450" r="329" stroke="var(--sc-ink-soft)" strokeWidth="16" pathLength="180" strokeDasharray=".16 .84" opacity=".55" />
      <circle cx="400" cy="450" r="324" stroke="var(--sc-ink-soft)" strokeWidth="28" pathLength="180" strokeDasharray=".22 4.78" opacity=".8" />
      <circle cx="655" cy="228" r="24" fill="var(--sc-trim-1)" />
      <circle cx="102" cy="291" r="15" fill="var(--sc-trim-2)" />
      <circle cx="241" cy="152" r="10" fill="var(--sc-trim-3)" />
    </>
  ),
};

function Plain({ world, part }: { world: WorldId; part: Part }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [id, ink] = [(name: string) => uid + name, (name: string) => `url(#${uid}${name})`];
  const { path, sill, threshold } = doors[world];

  if (part === 'reveal')
    return (
      <>
        <defs>
          <linearGradient id={id('r')} x1="100" x2="700" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--sc-reveal-shade)" />
            <stop offset=".3" stopColor="var(--sc-reveal-shade)" />
            <stop offset="1" stopColor="var(--sc-reveal)" />
          </linearGradient>
          <linearGradient id={id('t')} x1="0" x2="0" y1={sill - 20} y2={sill + 70} gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--sc-glow)" />
            <stop offset="1" stopColor="var(--sc-reveal)" />
          </linearGradient>
        </defs>
        <path d={REACH.reveal + path} fillRule="evenodd" fill={ink('r')} />
        {threshold && <path d={box(-60, sill, 920, 200)} fill={ink('t')} />}
      </>
    );

  if (part === 'spill')
    return (
      <>
        <defs>
          <radialGradient id={id('s')} cx="330" cy={sill + 96} r="420" gradientUnits="userSpaceOnUse" gradientTransform={`matrix(1 0 0 .25 0 ${(sill + 96) * 0.75})`}>
            <stop stopColor="var(--sc-glow)" stopOpacity=".85" />
            <stop offset=".45" stopColor="var(--sc-glow)" stopOpacity=".4" />
            <stop offset="1" stopColor="var(--sc-glow)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="330" cy={sill + 96} rx="420" ry="96" fill={ink('s')} />
      </>
    );

  return (
    <>
      <defs>
        <radialGradient id={id('w')} gradientUnits="userSpaceOnUse" cx="250" cy="330" r="1500">
          <stop offset=".1" stopColor="var(--sc-wall-lit)" />
          <stop offset=".55" stopColor="var(--sc-wall)" />
          <stop offset="1" stopColor="var(--sc-wall-shade)" />
        </radialGradient>
        <clipPath id={id('o')}>
          <path d={REACH.face + path} clipRule="evenodd" />
        </clipPath>
        <linearGradient id={id('f')} x1="0" x2="0" y1={sill} y2="1400" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--sc-wall-foot)" />
          <stop offset=".1" stopColor="var(--sc-wall-shade)" />
          <stop offset="1" stopColor="var(--sc-wall-foot)" />
        </linearGradient>
        <linearGradient id={id('k')} x1="0" x2="0" y1={sill - 190} y2={sill} gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--sc-wall-foot)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--sc-wall-foot)" stopOpacity=".5" />
        </linearGradient>
      </defs>
      <path d={REACH.face + path} fillRule="evenodd" fill={ink('w')} />
      <path d={box(-3600, sill - 190, 8000, 190) + path} fillRule="evenodd" fill={ink('k')} />
      <path d={box(-3600, sill, 8000, 3210)} fill={ink('f')} />
      <g clipPath={ink('o')} strokeLinejoin="round">
        {frames[world]({ id, ink })}
      </g>
    </>
  );
}

export default function Wall({ part }: { part: Part }) {
  return (
    <>
      {WORLDS.map(({ id }) => (
        <svg key={id} data-wall={id} className={`wall wall--${part}`} viewBox="0 0 800 850" fill="none" aria-hidden="true" focusable="false">
          <Plain world={id} part={part} />
        </svg>
      ))}
    </>
  );
}
