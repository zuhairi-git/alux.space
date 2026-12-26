'use client';

import { Fragment, useEffect, useId, useRef, type CSSProperties } from 'react';
import { useWorld } from '@/context/WorldContext';
import { doors } from '@/scenery/doors';
import { pictureSets } from '@/scenery/pictures';
import { WORLDS } from '@/worlds/registry';
import type { WorldId } from '@/worlds/types';
import { early, exported, onScreen, Plate } from './Picture';
import { need, shotOf } from './sheets';
import './space.css';

/**
 * The walls you start in front of. The plain ones are in the page itself, so the first paint
 * is right for every world; the stylesheet shows the active one, and its picture is laid
 * exactly over it.
 *
 * face: the near side of the wall, with its floor. reveal: the far edge of its thickness.
 * leaf: the door itself. spill: the light that falls in. Each fills a box of 800 × 850, and
 * the wall runs on past every edge of the screen.
 */
export type Part = 'face' | 'reveal' | 'leaf' | 'spill';

const box = (x: number, y: number, width: number, height: number) => `M${x} ${y}h${width}v${height}h${-width}Z`;
/** How far the plain wall runs. The reveal only fills the hole. */
const REACH = { face: box(-3600, -3000, 8000, 7000), reveal: box(-260, -260, 1320, 1320) };
/** Where the eye is on the board, in front of a door on the right of a wide screen. The floor boards run toward it. */
const EYE = { x: -10, y: 520 };

/** Between two boards of the wall. */
const BOARD = 122;
/** The lines of the floor: straight away from you. */
const floorLines = Array.from({ length: 41 }, (_, index) => {
  const x = EYE.x + (index - 20) * 212;
  const at = (y: number) => (EYE.x + ((x - EYE.x) * (y - EYE.y)) / 270).toFixed(0);
  return `M${at(790)} 790L${at(1700)} 1700`;
}).join('');

/** Flat boards: what you see until the picture is there, and beyond its edges. */
function Plain({ world, part }: { world: WorldId; part: Part }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [id, ink] = [(name: string) => uid + name, (name: string) => `url(#${uid}${name})`];
  const { path, sill, leaf } = doors[world];
  const { sides, edge } = pictureSets[world];
  const { wide, phone = wide } = shotOf(world, part === 'face' ? 'wall' : part, 'day') ?? {};
  const photo = phone?.place;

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
        {/* This one stays behind the picture: close to the door you look past the edge of it. */}
        <path d={REACH.reveal + path} fillRule="evenodd" fill={ink('r')} />
        <g className="wall-plain">
          <path d={box(-60, sill, 920, 200)} fill={ink('t')} />
        </g>
      </>
    );

  if (part === 'leaf')
    return (
      <>
        <defs>
          <clipPath id={id('c')}>
            <path d={path} />
          </clipPath>
          <linearGradient id={id('p')} x1="140" x2={leaf.hinge} gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--sc-red-lit)" />
            <stop offset=".5" stopColor="var(--sc-red)" />
            <stop offset="1" stopColor="var(--sc-red-shade)" />
          </linearGradient>
        </defs>
        <g className="wall-plain" clipPath={ink('c')}>
          <path d={path} fill={ink('p')} />
          <path d="M214 0V850M288 0V850M362 0V850M436 0V850M510 0V850M584 0V850" stroke="var(--sc-red-shade)" strokeWidth="5" />
          <path d="M219 0V850M293 0V850M367 0V850M441 0V850M515 0V850M589 0V850" stroke="var(--sc-red-lit)" strokeWidth="2" opacity=".6" />
          <path d={`${box(100, 268, 600, 52)}${box(100, 640, 600, 52)}`} fill={ink('p')} />
          <path d="M100 320H700M100 692H700" stroke="var(--sc-red-shade)" strokeWidth="7" />
          <path d="M100 268H700M100 640H700" stroke="var(--sc-red-lit)" strokeWidth="2.5" />
          <path d="M172 452h16v92h-16z" fill="var(--sc-structure)" />
          <path d={path} stroke="var(--sc-red-shade)" strokeWidth="8" fill="none" />
        </g>
      </>
    );

  if (part === 'spill')
    return (
      <>
        <defs>
          <linearGradient id={id('s')} x1="0" x2="0" y1={sill} y2="1330" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--sc-glow)" stopOpacity=".95" />
            <stop offset=".35" stopColor="var(--sc-glow)" stopOpacity=".5" />
            <stop offset="1" stopColor="var(--sc-glow)" stopOpacity="0" />
          </linearGradient>
          <filter id={id('b')} x="-20%" y="-10%" width="140%" height="130%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        {/* Light through the gap, up to the shadow of the leaf. */}
        <path className="wall-plain" d={`M150 ${sill + 6}H${leaf.hinge - 170}L330 1330H-420Z`} fill={ink('s')} filter={ink('b')} opacity="var(--sc-spill, .8)" />
      </>
    );

  /** Everything between two places across the wall, except where the picture is. */
  const beyond = (from: number, to: number) => {
    const [left, right] = [Math.max(from, photo![0] + 2), Math.min(to, photo![0] + photo![2] - 2)];
    return box(from, -3000, to - from, 7000) + box(left, photo![1] + 2, right - left, photo![3] - 4);
  };
  const fill = 'var(--wall-edge)';
  if (photo && sides)
    return (
      <>
        {(['day', 'night'] as const).map((light) => (
          <g key={light} className={`wall-${light}`}>
            {sides[light].map((colours, side) => (
              <Fragment key={side}>
                <linearGradient id={id(light + side)} x1="0" x2="0" y1="-3000" y2="4000" gradientUnits="userSpaceOnUse">
                  {colours.map(([y, colour]) => (
                    <stop key={y} offset={((y + 3000) / 7000).toFixed(4)} stopColor={colour} />
                  ))}
                </linearGradient>
                <path d={side ? beyond(400, 4400) : beyond(-3600, 401)} fillRule="evenodd" fill={ink(light + side)} />
              </Fragment>
            ))}
            {/* In the colour of the wall around it, so nothing shows where the picture will end. */}
            <path className="wall-plain" d={box(...photo) + path} fillRule="evenodd" fill={ink(`${light}0`)} />
          </g>
        ))}
      </>
    );
  if (photo)
    return (
      <>
        <path d={beyond(-3600, 4400)} fillRule="evenodd" fill={edge ? fill : 'var(--sc-wall)'} />
        <path className="wall-plain" d={box(...photo) + path} fillRule="evenodd" fill={edge ? fill : 'var(--sc-wall)'} />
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
        <pattern id={id('b')} width={BOARD} height="7000" x="18" y="-3000" patternUnits="userSpaceOnUse">
          <path d="M1 0V7000" stroke="var(--sc-wall-shade)" strokeWidth="2.4" />
          <path d="M3.4 0V7000" stroke="var(--sc-wall-lit)" strokeWidth="1.6" />
        </pattern>
        <linearGradient id={id('f')} x1="0" x2="0" y1={sill} y2="1400" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--sc-wall-foot)" />
          <stop offset=".12" stopColor="var(--sc-wall-shade)" />
          <stop offset="1" stopColor="var(--sc-wall-foot)" />
        </linearGradient>
        <linearGradient id={id('k')} x1="0" x2="0" y1={sill - 190} y2={sill} gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--sc-wall-foot)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--sc-wall-foot)" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <path d={REACH.face + path} fillRule="evenodd" fill={ink('w')} />
      <path d={REACH.face + path} fillRule="evenodd" fill={ink('b')} />
      <path d={box(-3600, sill - 190, 8000, 190) + path} fillRule="evenodd" fill={ink('k')} />
      {/* The frame around the hole, on the wall: a lit board with its shadow beside it. */}
      <g clipPath={ink('o')} strokeLinejoin="round">
        <path d={path} stroke="var(--sc-wall-foot)" strokeWidth="66" opacity=".5" transform="translate(5 5)" />
        <path d={path} stroke="var(--sc-wall-lit)" strokeWidth="56" />
        <path d={path} stroke="var(--sc-wall-shade)" strokeWidth="6" />
      </g>
      <path d={box(-3600, sill, 8000, 3210)} fill={ink('f')} />
      <path d={floorLines} stroke="var(--sc-wall-foot)" strokeWidth="3" />
      <path d={`M-3600 ${sill}H4400`} stroke="var(--sc-wall-foot)" strokeWidth="4" />
    </>
  );
}

export default function Wall({ part }: { part: Part }) {
  const { world: here } = useWorld();
  const last = useRef<HTMLSpanElement>(null);
  const name = part === 'face' ? 'wall' : part;

  // While the wall is on the screen, another world or light needs its wall too.
  useEffect(() => need((world) => (onScreen(last.current?.parentElement) && pictureSets[world].files[name] ? [{ name, board: 'door' }] : [])), [name]);

  return (
    <>
      {WORLDS.map(({ id }) => {
        const { edge } = pictureSets[id];
        const { leaf } = doors[id];
        return (
          <svg
            key={id}
            data-wall={id}
            className={`wall wall--${part}`}
            viewBox="0 0 800 850"
            fill="none"
            aria-hidden="true"
            focusable="false"
            style={
              {
                ...(edge && { '--edge-day': edge.day, '--edge-night': edge.night }),
                ...(part === 'leaf' && { '--hinge': `${leaf.hinge / 8}%` }),
              } as CSSProperties
            }
          >
            <Plain world={id} part={part} />
          </svg>
        );
      })}
      {WORLDS.map(
        ({ id }) =>
          pictureSets[id].files[name] && (
            <span
              key={id}
              className={`wall-photo wall-photo--${part}`}
              data-wall={id}
              aria-hidden="true"
              style={part === 'leaf' ? ({ '--hinge': `${doors[id].leaf.hinge / 8}%`, '--ajar': doors[id].leaf.ajar } as CSSProperties) : undefined}
            >
              <Plate world={id} name={name} board="door" active={id === here} />
              {part === 'face' && pictureSets[id].files.frame && <Plate world={id} name="frame" board="door" lazy active={id === here} />}
            </span>
          ),
      )}
      <span
        ref={last}
        hidden
        suppressHydrationWarning
        dangerouslySetInnerHTML={exported(() => {
          const script = early([name], part === 'face');
          return script && `<script>${script}</script>`;
        })}
      />
    </>
  );
}
