'use client';

import { useRef } from 'react';
import { useWorld } from '@/context/WorldContext';
import { ease } from '@/design-system/space/camera';
import { along, clearPlace } from '@/design-system/space/place';
import Scene from '@/design-system/space/Scene';
import { Stop, useWalk, useWalkStep } from '@/design-system/space/walk';
import { doors } from '@/scenery/doors';
import { approach, hold } from './approach';
import { LOOK, MOMENT, plans, reads } from './plans';

export type Waymark = { year: string; role: string; place: string; line: string };

/** Stop 3. The way here: one year at a time, the oldest first. */
export default function Path({ eyebrow, title, marks, marker }: { eyebrow: string; title: string; marks: readonly Waymark[]; marker: string }) {
  const { world } = useWorld();
  const { mode } = useWalk();
  const heading = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const years = useRef<(HTMLElement | null)[]>([]);

  useWalkStep((position, at, direction) => {
    const pin = field.current;
    const texts = years.current.map((item) => item?.firstElementChild as HTMLElement | null);
    if (position === null || at === 'flow' || !pin || !heading.current) {
      clearPlace(heading.current, ...texts);
      pin?.style.removeProperty('--near');
      return;
    }
    const read = reads[at].path;
    const { until } = plans[at].stops.path;
    const enter = read[0] - 45;
    const near = Math.min(ease(enter + 10, enter + 38, position), 1 - ease(until, until + 24, position));
    approach(heading.current, pin, { scale: 1 + ease(until, until + 34, position) * 0.12, opacity: near, look: LOOK.path[at], direction });
    pin.style.setProperty('--near', near.toFixed(3));
    const step = (position - read[0]) / (read[1] - read[0]);
    years.current.forEach((_, index) => {
      const ahead = hold(index - step);
      const { scale } = along(ahead, 0.86);
      const arrived = ease(enter - 4, enter + 20, position);
      approach(texts[index], pin, {
        scale,
        opacity: Math.min(arrived, 1 - ease(0.1, 0.62, ahead), 1 - ease(0.02, 0.3, -ahead)),
        look: LOOK.path[at],
        across: doors[world].way[at],
        direction,
      });
    });
  });

  return (
    <Stop
      name="path"
      id="path"
      marker={marker}
      className="home-path"
      scene={
        <div className="stop-scene">
          <Scene camera={{ x: 0, y: 0, z: 3.4, tilt: LOOK.path.wide, pan: 0.06, story: MOMENT.path }} />
        </div>
      }
    >
      <div className="stop-field" ref={field}>
        <div className="stop-heading" ref={heading} data-fit="heading">
          <p className="home-eyebrow">{eyebrow}</p>
          <h2 className="home-title">{title}</h2>
        </div>
        <ol className="home-marks">
          {marks.map(({ year, role, place, line }, index) => (
            <li
              key={year}
              className="home-mark"
              data-read={mode === 'flow' ? undefined : reads[mode].path[index]}
              ref={(element) => {
                years.current[index] = element;
              }}
            >
              <div className="home-mark-text" data-fit="panel">
                <h3>
                  <span className="home-year">{year}</span> <span className="home-role">{role}</span>
                </h3>
                <p className="home-place">
                  <bdi>{place}</bdi>
                </p>
                <p className="home-deed">{line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Stop>
  );
}
