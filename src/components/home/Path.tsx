'use client';

import { useRef } from 'react';
import { useWorld } from '@/context/WorldContext';
import { ease } from '@/design-system/space/camera';
import Picture from '@/design-system/space/Picture';
import { along, clearPlace } from '@/design-system/space/place';
import Scene from '@/design-system/space/Scene';
import { Stop, useWalk, useWalkStep } from '@/design-system/space/walk';
import { doors } from '@/scenery/doors';
import { approach, hold } from './approach';
import { LOOK, reads } from './plans';

export type Waymark = { year: string; role: string; place: string; line: string };

/**
 * Stop 3. The way here: a year on a lantern post beside the jetty, met one at a time, the
 * oldest first.
 */
export default function Path({ eyebrow, title, marks, marker }: { eyebrow: string; title: string; marks: readonly Waymark[]; marker: string }) {
  const { world } = useWorld();
  const { mode } = useWalk();
  const heading = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLDivElement>(null);
  const posts = useRef<(HTMLElement | null)[]>([]);

  useWalkStep((position, at, direction) => {
    const pin = field.current;
    const texts = posts.current.map((post) => post?.firstElementChild as HTMLElement | null);
    if (position === null || at === 'flow' || !pin || !heading.current) {
      clearPlace(heading.current, ...posts.current, ...texts);
      pin?.style.removeProperty('--near');
      return;
    }
    const read = reads[at];
    const enter = read[0] - 45;
    const near = ease(enter + 10, enter + 38, position).toFixed(3);
    heading.current.style.opacity = near;
    pin.style.setProperty('--near', near);
    const step = (position - read[0]) / (read[1] - read[0]);
    posts.current.forEach((post, index) => {
      const ahead = Math.max(hold(index - step), index === read.length - 1 ? 0 : -9);
      const { scale, opacity, order } = along(ahead, 0.86);
      // On a phone the words need the whole width, so only one post stands there at a time.
      const alone = at === 'compact' ? 1 - ease(0.2, 0.62, ahead) : 1;
      approach(post, pin, {
        scale,
        opacity: Math.min(opacity, alone, ease(enter - 4, enter + 20, position)),
        look: LOOK.path[at],
        across: doors[world].way[at],
        direction,
      });
      if (post) post.style.zIndex = String(order);
      // The posts further along only show the way: their words come with them.
      if (texts[index]) texts[index].style.opacity = Math.min(1 - ease(0.1, 0.62, ahead), 1 - ease(0.02, 0.3, -ahead)).toFixed(3);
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
              data-read={mode === 'flow' ? undefined : reads[mode][index]}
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
