'use client';

import React, { useEffect, useRef, useState } from 'react';
import Mark from '@/components/ui/Mark';
import { useWorld } from '@/context/WorldContext';
import Scene from '@/design-system/space/Scene';
import enCatalog from '@/locales/en/common.json';
import { contrast, formatRatio, tokenColor } from '@/utils/color-contrast';
import { WORLDS } from '@/worlds/registry';
import CopyName from '../../shared/CopyName';
import { Note, Part } from '../../shared/Samples';
import Usage from '../../shared/Usage';

/** The colours of a landscape, at the height where you find them in it. */
const SCENE = [
  { token: '--sc-sky-1', name: 'The top of the sky', at: 7 },
  { token: '--sc-sky-2', name: 'Lower down', at: 21 },
  { token: '--sc-sky-3', name: 'Above the horizon', at: 35 },
  { token: '--sc-glow', name: 'The light itself', at: 49 },
  { token: '--sc-water-1', name: 'Water, far away', at: 63 },
  { token: '--sc-structure-lit', name: 'What people built', at: 77 },
  { token: '--sc-water-2', name: 'Water, at your feet', at: 91 },
];

const WALLS = ['--sc-wall-lit', '--sc-wall', '--sc-wall-shade'];
const WALL_NAMES = ['in the light', 'on the wall', 'in the shade'];

/** The words on a wall. */
const INKS = [
  { token: '--foreground', name: 'Ink', use: 'What you read.' },
  { token: '--muted-foreground', name: 'Soft ink', use: 'Facts beside something more important: a place, a year.' },
  { token: '--primary', name: 'Accent', use: 'The one thing that matters now.' },
];

/** What a component asks for. tokens.css makes these from the colours of the scene. */
const ROLES = [
  { token: '--background', use: 'The wall. Every page and every surface.' },
  { token: '--foreground', use: 'Words, icons and lines that carry meaning.' },
  { token: '--muted-foreground', use: 'Quiet facts.' },
  { token: '--primary', use: 'The accent: the main button, the current item, a marked word, the focus ring.' },
  { token: '--text-on-primary', use: 'Words on the accent.' },
  { token: '--fill', use: 'The bed of a bar, code, and the place of a picture that is still loading.' },
  { token: '--border-subtle', use: 'A hairline between two rows.' },
  { token: '--border-strong', use: 'The line above a group.' },
  { token: '--border-control', use: 'A line that a control needs to be seen.' },
  { token: '--color-error', use: 'An error. The words say what is wrong; the colour helps to find it.' },
  { token: '--color-success', use: 'Something has worked. The words come first here too.' },
];

/** Measures inside an element that carries a world, again whenever the page changes world or light. */
function useRatios<T>(measure: (scope: HTMLElement) => T) {
  const { world, resolvedAppearance } = useWorld();
  const scope = useRef<HTMLDivElement>(null);
  const [ratios, setRatios] = useState<T | null>(null);
  const latest = useRef(measure);
  useEffect(() => {
    // After the fade between two worlds, which would give a colour halfway.
    const read = () => scope.current && setRatios(latest.current(scope.current));
    read();
    const timer = window.setTimeout(read, 900);
    return () => window.clearTimeout(timer);
  }, [world, resolvedAppearance]);
  return { scope, ratios };
}

const ratioOf = (scope: Element, text: string, ground: string) => {
  const [ink, wall] = [tokenColor(scope, text), tokenColor(scope, ground)];
  return ink && wall ? contrast(ink, wall) : null;
};
const lowest = (scope: Element, text: string, grounds: string[]) =>
  Math.min(...grounds.map((ground) => ratioOf(scope, text, ground) ?? Infinity));

function OnTheWall() {
  const { scope, ratios } = useRatios((element) => INKS.map(({ token }) => WALLS.map((wall) => ratioOf(element, token, wall))));
  return (
    <div ref={scope} className="guide-inks">
      {INKS.map(({ token, name, use }, ink) => (
        <div key={token}>
          <p className="type-title" style={{ color: `var(${token})` }}>
            {name}
          </p>
          <div>
            <p className="type-body">{use}</p>
            <p className="type-ui-body nums-tabular text-quiet mt-1 min-h-[1.5em]">
              {ratios && WALL_NAMES.map((where, wall) => `${formatRatio(ratios[ink][wall])} ${where}`).join(', ')}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

const PAIRS = [
  { name: 'Ink', measure: (scope: Element) => lowest(scope, '--sc-ink', WALLS), least: 4.5 },
  { name: 'Soft ink', measure: (scope: Element) => lowest(scope, '--sc-ink-soft', WALLS), least: 4.5 },
  { name: 'Accent', measure: (scope: Element) => lowest(scope, '--sc-accent', WALLS.slice(0, 2)), least: 4.5 },
  { name: 'On the accent', measure: (scope: Element) => lowest(scope, '--sc-on-accent', ['--sc-accent']), least: 4.5 },
  { name: 'Error', measure: (scope: Element) => lowest(scope, '--sc-error', WALLS.slice(0, 2)), least: 4.5 },
  { name: 'Success', measure: (scope: Element) => lowest(scope, '--sc-success', WALLS.slice(0, 2)), least: 4.5 },
];

const COMBINATIONS = WORLDS.flatMap(({ id, appearances }) => appearances.map((appearance) => ({ id, appearance })));

/** Nine rooms, measured one by one: each row carries its own world. */
function Measured() {
  const { scope, ratios } = useRatios((element) =>
    Array.from(element.querySelectorAll('[data-room]'), (room) => PAIRS.map(({ measure }) => measure(room))),
  );
  return (
    <div ref={scope} dir="ltr" role="region" aria-label="Measured contrast" tabIndex={0} className="overflow-x-auto">
      <table className="guide-measured type-ui-body">
        <thead>
          <tr>
            <th>World</th>
            {PAIRS.map(({ name }) => (
              <th key={name}>{name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMBINATIONS.map(({ id, appearance }, row) => (
            <tr key={`${id}-${appearance}`}>
              <th>
                <span data-room="" data-world={id} data-appearance={appearance} className="guide-measured__room" aria-hidden="true">
                  <span />
                </span>
                {enCatalog.worlds[id].name}, {appearance}
              </th>
              {PAIRS.map(({ name, least }, pair) => {
                const ratio = ratios?.[row]?.[pair];
                return (
                  <td key={name} className={ratio && ratio < least ? 'font-semibold text-[var(--color-error)]' : ''}>
                    {ratio ? formatRatio(ratio) : '…'}
                    {ratio && ratio < least ? ' too low' : ''}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ColorsSection() {
  return (
    <>
      <div className="guide-scene-key">
        <div className="guide-scene-key__view guide-frame" aria-hidden="true">
          <span>
            <Scene name="rest" />
          </span>
        </div>
        <ul>
          {SCENE.map(({ token, name, at }) => (
            <li key={token} style={{ '--y': at } as React.CSSProperties}>
              <span className="guide-chip" style={{ background: `var(${token})` }} aria-hidden="true" />
              <span>
                <span className="type-ui-body block">{name}</span>
                <CopyName name={token} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <Note className="mt-14">
        <p>
          No colour is chosen on its own. Each world has a place and one source of light, and its colours are what you would
          see there: the sky from the top down to the horizon, the water, the wall you stand in front of, and the light that
          falls on it. Change the world or the light in the header, and this page changes with it.
        </p>
      </Note>

      <Part title="Words on a wall">
        <OnTheWall />
      </Part>

      <Part title="One accent" id="accent">
        <p className="type-statement max-w-[20ch]">
          It marks <Mark animate>the one thing</Mark> you came for.
        </p>
        <Note className="mt-10">
          <p>
            The accent is the colour of the door, the lamp or the sign of a world. On a page it means: this is the way in,
            this is where you are, or this is the part that matters. When two things have it, neither does.
          </p>
          <p>
            In a text, put two equals signs around the phrase. It works in every language file, and the signs themselves never
            reach the page.
          </p>
        </Note>
        <Usage
          code={`import { Mark } from '@/design-system';
import { marked } from '@/utils/marked';

<h2 className="type-h1">{marked('One list for ==every team==')}</h2>
<Mark animate>the one thing</Mark>   // the colour comes up on arrival, once on a page`}
        />
      </Part>

      <Part title="Measured in every room">
        <Note className="mb-10">
          <p>
            Your browser measures these now. Text needs 4.5:1 (WCAG 2.2, level AA). Ink and soft ink are measured on the lit,
            the plain and the shaded wall, and the lowest value is shown.
          </p>
        </Note>
        <Measured />
      </Part>

      <Part title="Names to use">
        <ul className="guide-roles">
          {ROLES.map(({ token, use }) => (
            <li key={token}>
              <span className="guide-chip" style={{ background: `var(${token})` }} aria-hidden="true" />
              <CopyName name={token} />
              <span className="type-body">{use}</span>
            </li>
          ))}
        </ul>
        <Usage
          code={`<p className="text-foreground">Ink</p>
<p className="text-quiet">Helsinki, 2024</p>
<p className="text-[var(--primary)]">You are here</p>
<p className="text-[var(--color-error)]">The address needs an @</p>

/* A colour of a scene, for something that stands in one. In CSS only. */
background: linear-gradient(var(--sc-wall-lit), var(--sc-wall));`}
        />
      </Part>
    </>
  );
}
