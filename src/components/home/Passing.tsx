'use client';

import { useRef, type ReactNode } from 'react';
import { ease } from '@/design-system/space/camera';
import { clearPlace } from '@/design-system/space/place';
import Scene from '@/design-system/space/Scene';
import { Stop, useWalk, useWalkStep } from '@/design-system/space/walk';
import { approach, pass } from './approach';
import { LOOK, MOMENT, plans, reads, type Reading } from './plans';

/**
 * A stop where a few things come toward you out of the haze, one at a time, stay to be read
 * and pass. `heading` stays above them. `beside` is what stands next to them the whole time.
 */
export default function Passing({
  name,
  marker,
  heading,
  items,
  beside,
  lang,
}: {
  name: Exclude<Reading, 'path'>;
  marker: string;
  heading?: ReactNode;
  items: readonly ReactNode[];
  beside?: ReactNode;
  /** Set when the items are in another language than the page. */
  lang?: 'en';
}) {
  const { mode } = useWalk();
  const field = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const side = useRef<HTMLDivElement>(null);
  const things = useRef<(HTMLElement | null)[]>([]);

  useWalkStep((position, at, direction) => {
    const pin = field.current;
    if (position === null || at === 'flow' || !pin) {
      clearPlace(head.current, side.current, ...things.current);
      pin?.style.removeProperty('--near');
      return;
    }
    const { read, until } = plans[at].stops[name];
    const look = LOOK[name][at];
    const near = Math.min(ease(read - 36, read - 10, position), 1 - ease(until, until + 24, position));
    const leaving = ease(until, until + 34, position);
    pin.style.setProperty('--near', near.toFixed(3));
    approach(head.current, pin, { scale: 1 + leaving * 0.12, opacity: near, look, direction });
    things.current.forEach((thing, index) => {
      const next = reads[at][name][index + 1];
      const { scale, opacity } = pass(position, reads[at][name][index], next ? next - 26 : until);
      approach(thing, pin, { scale, opacity, look, across: 0.63, direction });
    });
    if (side.current) {
      const arriving = 1 - ease(read - 46, read - 6, position);
      const gone = ease(until, until + 38, position);
      side.current.style.transform = `translate3d(${((arriving * 26 + gone * 34) * direction).toFixed(2)}%, ${(arriving * 5).toFixed(2)}%, 0) scale(${(1 - arriving * 0.1 + gone * 0.16).toFixed(4)})`;
      side.current.style.opacity = Math.min(1 - ease(0.3, 1, arriving), 1 - ease(0.1, 0.8, gone)).toFixed(3);
    }
  });

  return (
    <Stop
      name={name}
      id={name}
      marker={marker}
      className={`home-passing home-${name}`}
      scene={
        <div className="stop-scene">
          <Scene camera={{ x: 0, y: 0, z: 2.6, tilt: LOOK[name].wide, pan: 0.06, open: beside ? 1 : 0, story: MOMENT[name] }} />
        </div>
      }
    >
      {beside && (
        <div className="home-beside" ref={side}>
          {beside}
        </div>
      )}
      <div className="stop-field" ref={field}>
        {heading && (
          <div className="stop-heading" ref={head} data-fit="heading">
            {heading}
          </div>
        )}
        <ul className="home-things" {...(lang ? { lang, dir: 'ltr' } : {})}>
          {items.map((item, index) => (
            <li
              key={index}
              className="home-thing"
              data-fit={heading ? 'panel' : undefined}
              data-fit-within={heading ? undefined : ''}
              data-read={mode === 'flow' ? undefined : reads[mode][name][index]}
              ref={(element) => {
                things.current[index] = element;
              }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Stop>
  );
}
