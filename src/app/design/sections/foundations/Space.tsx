'use client';

import React, { useEffect, useRef, useState } from 'react';
import Slider from '@/components/ui/Slider';
import { useWorld } from '@/context/WorldContext';
import { presence, project, type LayerDepth } from '@/design-system/space/camera';
import Scene, { type SceneHandle } from '@/design-system/space/Scene';
import { drawings } from '@/scenery/drawn';
import { hasPictures, pictureSets } from '@/scenery/pictures';
import type { WorldId } from '@/worlds/types';
import { Note, Part, Terms } from '../../shared/Samples';
import Usage from '../../shared/Usage';

type Layer = LayerDepth & { id: string; front?: boolean };

/** The layers of the walk in a world, the furthest first. */
function layersOf(world: WorldId): Layer[] {
  const layers: Layer[] = hasPictures(world)
    ? Object.entries(pictureSets[world].files).flatMap(([id, { depth }]) => (depth ? [{ ...depth, id }] : []))
    : drawings[world].layers.map(({ id, z, at, shown, front }) => ({ id, z, at, shown, front }));
  return layers.sort((one, other) => other.z - one.z);
}

const HOME = { x: 0, y: 0 };
/** How far you can walk here: to the end of the jetty. */
const END = 4;
const SIDE = 0.4;

/** A distance on the plan, 0…1. The far ones are drawn closer together, or the near ones would be one line. */
const onPlan = (z: number) => Math.log1p(z * 1.4) / Math.log1p(60 * 1.4);

/** The scene from the side: where every layer stands, and where you are. */
function Plan({ layers, at }: { layers: Layer[]; at: number }) {
  const you = 40 + onPlan(at) * 900;
  return (
    <svg viewBox="0 0 1000 210" className="guide-plan" aria-hidden="true">
      <path d={`M${you} 128 1000 26V170Z`} fill="var(--sc-glow)" opacity=".34" />
      <path d="M0 170H1000" stroke="currentColor" opacity=".45" />
      {layers.map(({ id, z, shown }, index) => {
        const x = 40 + onPlan(z) * 900;
        const there = presence(shown, at) > 0 && z > at;
        return (
          <path key={id} d={`M${x} ${36 + (index % 3) * 9}V170`} stroke="currentColor" strokeWidth={there ? 2 : 1} opacity={there ? 0.8 : 0.25} />
        );
      })}
      {/* You, on the way. */}
      <g transform={`translate(${you} 170)`} fill="var(--primary)">
        <circle cy="-48" r="6" />
        <path d="M-6-38H6L9-14 5 0H-5L-9-14Z" />
      </g>
    </svg>
  );
}

export default function SpaceSection() {
  const { world } = useWorld();
  const layers = layersOf(world);
  const back = useRef<SceneHandle>(null);
  const front = useRef<SceneHandle>(null);
  const [walked, setWalked] = useState(1.9);
  const [aside, setAside] = useState(0);
  const drag = useRef<{ from: number; aside: number } | null>(null);
  const camera = { x: aside, y: 0, z: walked, tilt: 0.04 };

  useEffect(() => {
    back.current?.look(camera);
    front.current?.look(camera);
  });

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const turn = document.documentElement.dir === 'rtl' ? -1 : 1;
    const moved = ((event.clientX - drag.current.from) / event.currentTarget.clientWidth) * turn;
    setAside(Math.max(-SIDE, Math.min(SIDE, drag.current.aside - moved * 0.8)));
  };

  return (
    <>
      {/* The two sliders do the same for the keyboard. */}
      <div
        className="guide-walk-stand guide-frame"
        aria-hidden="true"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { from: event.clientX, aside };
        }}
        onPointerMove={move}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <span>
          <Scene ref={back} camera={camera} home={HOME} />
          <Scene ref={front} side="front" camera={camera} home={HOME} />
        </span>
      </div>
      <div className="guide-walk-hands">
        <Slider
          label="Walk ahead"
          min={0}
          max={END}
          step={0.05}
          value={walked}
          onChange={setWalked}
          valueText={walked.toFixed(2)}
          helperText="1 is the distance from you to the wall you start in front of."
        />
        <Slider
          label="Step aside"
          min={-SIDE}
          max={SIDE}
          step={0.02}
          value={aside}
          onChange={setAside}
          valueText={aside.toFixed(2)}
          helperText="In widths of the screen. You can also drag the picture."
        />
      </div>

      <Part title="The same place from the side">
        <Note className="mb-10">
          <p>
            Each layer is one flat picture. It stands at a real distance and never moves. Only you move, and the size and the
            place of every layer follow from that: what is twice as near looks twice as large, and moves twice as far.
          </p>
        </Note>
        <Plan layers={layers} at={walked} />
        <div role="region" aria-label="Layers" tabIndex={0} dir="ltr" className="overflow-x-auto">
          <table className="guide-measured type-ui-body mt-8">
            <thead>
              <tr>
                <th>Layer</th>
                <th>Distance</th>
                <th>Size now</th>
                <th>Moved aside</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {layers.map((layer) => {
                const seen = presence(layer.shown, walked) > 0 && layer.z - walked > 0.08;
                const { scale, x } = project(layer, camera, HOME);
                return (
                  <tr key={layer.id}>
                    <th className="type-ui-data">{layer.id}</th>
                    <td>{layer.z}</td>
                    <td>{seen ? `${Math.round(scale * 100)}%` : ''}</td>
                    <td>{seen ? `${(x * 100).toFixed(1)}%` : ''}</td>
                    <td className="text-quiet">{seen ? (layer.front ? 'in front of the words' : '') : 'out of sight'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Part>

      <Part title="How a scene is made">
        <Terms
          terms={[
            { name: 'The board', text: 'Every layer is drawn on the same board of 1600 by 1000, with the horizon at 580. A door is drawn on a board of 800 by 850. So a picture can be replaced and still fits.' },
            { name: 'The point at the end', text: 'Everything grows out of one point: the middle of the screen, 58% down. The horizon, the jetty and the light all lead there.' },
            { name: 'The camera', text: 'Three numbers say where you stand: to the side, up, and ahead. Two more say where you look. A track turns the scroll position into these numbers.' },
            { name: 'The page', text: 'The words are ordinary sections in ordinary order. The scene lies behind them, is hidden from screen readers and can be left out.' },
          ]}
        />
        <Usage
          code={`import Scene, { type SceneHandle } from '@/design-system/space/Scene';
import { useScrollProgress } from '@/design-system/space/scroll';
import { track } from '@/design-system/space/camera';

const walked = track([0, 0], [1, 3.4]);   // scroll position to distance

const scene = useRef<SceneHandle>(null);
useScrollProgress(section, (progress) => {
  scene.current?.look({ x: 0, y: 0, z: walked(progress ?? 0) });   // null: no motion wanted
});

<Scene ref={scene} />             // walk, the whole place
<Scene name="rest" />             // one still view`}
        />
      </Part>
    </>
  );
}
