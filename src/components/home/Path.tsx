'use client';

import { useRef } from 'react';
import { useWorld } from '@/context/WorldContext';
import { ease } from '@/design-system/space/camera';
import Picture from '@/design-system/space/Picture';
import { along, clearPlace } from '@/design-system/space/place';
import Scene from '@/design-system/space/Scene';
import { Stop, useWalk, useWalkStep } from '@/design-system/space/walk';
import { doors } from '@/scenery/doors';
import { approach, hold, plant } from './approach';
import { cameraAt, LOOK, plans, reads } from './plans';

export type Waymark = { year: string; role: string; place: string; line: string };

/** How far below the horizon the foot of a post is when you read its words, in heights of the screen. */
const FOOT = { wide: 0.32, compact: 0.12 } as const;
const NO_DOOR = { x: 0, tilt: 0, pan: 0 };

/**
 * Stop 3. The way here: a year and a lantern post on the jetty, met one at a time, the oldest
 * first.
 */
export default function Path({ eyebrow, title, marks, marker }: { eyebrow: string; title: string; marks: readonly Waymark[]; marker: string }) {
  const { world } = useWorld();
  const { mode } = useWalk();
  const heading = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const posts = useRef<(HTMLElement | null)[]>([]);

  useWalkStep((position, at, direction) => {
    const pin = field.current;
    const texts = posts.current.map((item) => item?.firstElementChild as HTMLElement | null);
    const lamps = posts.current.map((item) => item?.lastElementChild as HTMLElement | null);
    if (position === null || at === 'flow' || !pin || !heading.current) {
      clearPlace(heading.current, ...texts, ...lamps);
      pin?.style.removeProperty('--near');
      return;
    }
    const read = reads[at].path;
    const { until } = plans[at].stops.path;
    const enter = read[0] - 45;
    const near = Math.min(ease(enter + 10, enter + 38, position), 1 - ease(until, until + 24, position));
    approach(heading.current, pin, { scale: 1 + ease(until, until + 34, position) * 0.12, opacity: near, look: LOOK.path[at], direction });
    pin.style.setProperty('--near', near.toFixed(3));
    const camera = cameraAt(position, at, NO_DOOR);
    const step = (position - read[0]) / (read[1] - read[0]);
    posts.current.forEach((_, index) => {
      const ahead = hold(index - step);
      const { scale, opacity, order } = along(ahead, 0.86);
      const arrived = ease(enter - 4, enter + 20, position);
      approach(texts[index], pin, {
        scale,
        opacity: Math.min(arrived, 1 - ease(0.1, 0.62, ahead), 1 - ease(0.02, 0.3, -ahead)),
        look: LOOK.path[at],
        across: doors[world].way[at],
        direction,
      });
      // The posts further along show the way before their words come.
      plant(lamps[index], pin.parentElement!, {
        scale,
        foot: FOOT[at],
        opacity: Math.min(opacity, arrived),
        camera,
        jetty: doors[world].jetty,
        direction,
      });
      if (lamps[index]) lamps[index].style.zIndex = String(order);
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
          <Scene camera={{ x: 0, y: 0, z: 3.4, tilt: LOOK.path.wide }} />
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
                posts.current[index] = element;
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
              <Picture name="mark" className="home-post" />
            </li>
          ))}
        </ol>
      </div>
    </Stop>
  );
}
