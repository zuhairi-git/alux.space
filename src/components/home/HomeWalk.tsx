'use client';

import { useRef, useState, type ReactNode } from 'react';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { ease } from '@/design-system/space/camera';
import Scene, { type SceneHandle } from '@/design-system/space/Scene';
import { useWalk, useWalkStep, Walk, type Direction } from '@/design-system/space/walk';
import Door from './Door';
import Path, { type Waymark } from './Path';
import { cameraAt, DISSOLVE, plans, type Door as DoorPlace } from './plans';
import Work, { type WorkEntry } from './Work';
import './home.css';

/** The world the stops share. It stays on the screen while they change, and dissolves at the end. */
function Scenes({ door }: { door: DoorPlace }) {
  const back = useRef<SceneHandle>(null);
  const front = useRef<SceneHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { mode } = useWalk();
  useWalkStep((position) => {
    if (position === null) return;
    const camera = cameraAt(position, mode, door);
    back.current?.look(camera);
    front.current?.look(camera);
    if (!stage.current || mode === 'flow') return;
    const { length } = plans[mode];
    const left = 1 - ease(length - DISSOLVE, length - 4, position);
    stage.current.style.opacity = left < 1 ? left.toFixed(3) : '';
    stage.current.style.visibility = left ? '' : 'hidden';
  });
  if (mode === 'flow') return null;
  const start = cameraAt(0, mode, door);
  const home = { x: door.x, y: 0 };
  return (
    <>
      <div className="walk-stage" ref={stage}>
        <div className="walk-view">
          <Scene ref={back} camera={start} home={home} lean={18} />
        </div>
      </div>
      <div className="walk-stage walk-stage--front">
        <div className="walk-view">
          <Scene ref={front} side="front" camera={start} home={home} lean={18} />
        </div>
      </div>
    </>
  );
}

/** What the first three stops say. */
export type WalkWords = {
  name: string;
  door: HomeLocaleCopy['door'];
  work: HomeLocaleCopy['work'];
  entries: readonly WorkEntry[];
  action: string;
  all: { label: string; href: string };
  path: { eyebrow: string; title: string; marks: readonly Waymark[] };
  stops: HomeLocaleCopy['stops'];
};

/** Through the door, up to the work, along the jetty and on past the stops in `children`, in one walk. */
export default function HomeWalk({ words, direction, children }: { words: WalkWords; direction: Direction; children: ReactNode }) {
  const [door, setDoor] = useState<DoorPlace>({ x: 0.24, tilt: 0, pan: 0 });
  const { stops } = words;
  return (
    <Walk plans={plans} direction={direction} className="home-walk">
      <Scenes door={door} />
      <Door name={words.name} copy={words.door} marker={stops.door} place={door} onMeasure={setDoor} />
      <Work copy={words.work} entries={words.entries} marker={stops.work} action={words.action} all={words.all} />
      <Path {...words.path} marker={stops.path} />
      {children}
    </Walk>
  );
}
