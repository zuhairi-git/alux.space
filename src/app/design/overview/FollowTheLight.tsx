'use client';

import React, { useRef } from 'react';
import { ease, track, type Camera } from '@/design-system/space/camera';
import Scene, { type SceneHandle } from '@/design-system/space/Scene';
import { useScrollProgress } from '@/design-system/space/scroll';
import Wall from '@/design-system/space/Wall';

const PARTS = [
  {
    title: 'A wall',
    text: 'A page starts in front of a wall. It is quiet and lit from one side, and the words stand on it. There are no boxes to put them in.',
  },
  {
    title: 'A door',
    text: 'One opening shows the world outside. It is the only spectacular thing on a page, so you always know where to look first.',
  },
  {
    title: 'A way',
    text: 'Outside, things stand at real distances. When you scroll, what is near passes you and what is far stays. That is how you feel where you are.',
  },
  {
    title: 'One light',
    text: 'Every world has one source of light and one accent colour. The accent marks the word, the link or the button that matters now.',
  },
];

/** The first step begins when its words are in the middle of the screen, the last one ends there. */
const READING = [[0, 0.55], [1, 0.75]] as const;

/** How far you have walked at a point of the way. The parts are a quarter of it each. */
const walked = track([0, 0], [0.44, 0], [0.74, 1.9], [1, 3.3]);
/** Outside you look up a little, at the light. */
const lookUp = track([0.44, 0], [0.8, 0.02], [1, 0.12]);
const cameraAt = (way: number): Camera => ({ x: 0, y: 0, z: walked(way), tilt: lookUp(way) });
/** Where the door stands open and you see all four parts: the view without motion. */
const WHOLE = 0.42;

/** The four parts of every page, one after the other on a stage that stays beside the words. */
export default function FollowTheLight() {
  const steps = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const scene = useRef<SceneHandle>(null);

  useScrollProgress(
    steps,
    (progress) => {
      const way = progress ?? WHOLE;
      const near = wall.current;
      if (!near) return;
      scene.current?.look(cameraAt(way));
      const z = walked(way);
      near.hidden = z >= 0.92;
      near.style.transform = z > 0 ? `scale(${(1 / (1 - Math.min(z, 0.95))).toFixed(4)})` : '';
      near.style.setProperty('--open', ease(0.14, 0.42, way).toFixed(3));
      near.querySelector<HTMLElement>('.door-light')!.style.opacity = (ease(0.12, 0.34, way) * 0.86).toFixed(3);
      steps.current?.style.setProperty('--at', way.toFixed(4));
    },
    { range: READING },
  );

  return (
    <div className="guide-follow">
      <div className="guide-follow-stage guide-frame" aria-hidden="true">
        <Scene ref={scene} camera={cameraAt(WHOLE)} home={{ x: 0, y: 0 }} />
        <div className="guide-follow-wall" ref={wall}>
          <div className="door-board">
            <div className="door-far">
              <Wall part="reveal" />
            </div>
            <div className="door-leaf">
              <span className="door-hinge" data-walking="">
                <Wall part="leaf" />
              </span>
            </div>
            <Wall part="face" />
            <span className="door-light">
              <Wall part="spill" />
            </span>
          </div>
        </div>
      </div>
      <div className="guide-follow-steps" ref={steps}>
        <span className="guide-follow-light" aria-hidden="true" />
        <ol>
          {PARTS.map(({ title, text }) => (
            <li key={title}>
              <h3 className="type-h2">{title}</h3>
              <p className="type-reading">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
