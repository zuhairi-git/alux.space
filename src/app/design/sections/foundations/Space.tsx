'use client';

import React, { useEffect, useRef, useState } from 'react';
import Slider from '@/components/ui/Slider';
import type { Camera } from '@/design-system/space/camera';
import Scene, { type SceneHandle } from '@/design-system/space/Scene';
import { Part, Terms } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const HOME = { x: 0, y: 0 };
/** How far you can walk here. */
const END = 4;
const SIDE = 0.4;

export default function SpaceSection() {
  const back = useRef<SceneHandle>(null);
  const [walked, setWalked] = useState(1.9);
  const [aside, setAside] = useState(0);
  const drag = useRef<{ from: number; aside: number } | null>(null);
  const camera: Camera = { x: aside, y: 0, z: walked, tilt: 0.04, story: walked / END };

  useEffect(() => {
    back.current?.look(camera);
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

      <Part title="How a scene is made">
        <Terms
          terms={[
            { name: 'The drawing', text: 'Each world is one shader: a short program that works out the colour of every point of the view, many times a second. There is no picture to load, and it is sharp at any size.' },
            { name: 'The heart', text: 'What the world is about has one place in the view, and everything else is built around it. Words stand beside it, or above it on a phone, and there the drawing steps back.' },
            { name: 'The story', text: 'A number from 0 to 1 says how far you are. The scroll position turns into it, so the world moves on while you read.' },
            { name: 'The colours', text: 'They come from the tokens of the world, in scenes.css, the same ones the page uses.' },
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
  scene.current?.look({ x: 0, y: 0, z: walked(progress ?? 0), story: progress ?? 0 });   // null: no motion wanted
});

<Scene ref={scene} />             // walk, the whole place
<Scene name="rest" />             // one still view`}
        />
      </Part>
    </>
  );
}
