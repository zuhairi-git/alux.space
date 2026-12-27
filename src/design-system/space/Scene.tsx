'use client';

import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react';
import { HEART } from '@/scenery/doors';
import type { WorldId } from '@/worlds/types';
import { boardOn, ease, project, sighted, VANISH, type Camera } from './camera';
import Drawing, { type DrawingHandle, type Look } from './Drawing';
import { useMotionLevel } from './motion';
import './space.css';

/** walk: the place the camera moves through. rest: one view of its heart, for a small opening. */
export type SceneName = 'walk' | 'rest';

export type SceneHandle = { look: (camera: Camera) => void };

const STILL: Camera = { x: 0, y: 0, z: 0 };
/** The part of its story each world shows best in one view. */
const MOMENT: Record<WorldId, number> = { original: 0.3, nebula: 0.5, multiverse: 0.02, hextech: 0.02, trisolaris: 0.02 };

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** What the camera sees: the heart of the scene keeps its place on the board, however the screen is cut. */
function through(camera: Camera, home: Pick<Camera, 'x' | 'y'>, lean: { x: number; y: number }, width: number, height: number): Look {
  const { scale, x, y } = project(HEART, camera, home);
  const place = sighted(HEART, width, height);
  return {
    heart: [VANISH.x + place.x * scale + x + lean.x / width, VANISH.y + place.y * scale + y + lean.y / height],
    reach: (HEART.reach * boardOn(width, height).unit * scale) / height,
    horizon: VANISH.y + (camera.tilt ?? 0) + (0.4 * lean.y) / height,
    story: camera.story ?? 0,
    walk: camera.z,
    open: camera.open,
    // On the wall words need nothing. Behind it, the drawing steps back for them.
    calm: 0.86 * ease(0.8, 1.9, camera.z),
  };
}

/**
 * The world behind a stretch of page. Purely decorative, and hidden from assistive technology.
 *
 * Every scene is composed for a page that reads from left to right. In a page that reads
 * from right to left the stylesheet mirrors the whole scene, so its numbers never change.
 *
 * `home` is the camera's sideways resting point: the scene is made for it.
 */
export default function Scene({
  name = 'walk',
  camera: view,
  home,
  ref,
  lean = 0,
  world,
}: {
  /** Shows another world. Put data-world with the same id on an ancestor for its colours. */
  world?: WorldId;
  name?: SceneName;
  /** The view to start from, and the only view when nothing drives the camera. */
  camera?: Camera;
  home?: Pick<Camera, 'x' | 'y'>;
  ref?: Ref<SceneHandle>;
  /** How far, in pixels, leaning moves the view. */
  lean?: number;
}) {
  const camera = view ?? STILL;
  const level = useMotionLevel();
  const drawing = useRef<DrawingHandle>(null);
  const state = useRef({ camera, home: home ?? camera, lean: { x: 0, y: 0 } });
  const driven = useRef(false);

  useBrowserLayoutEffect(() => {
    if (!driven.current) state.current.camera = camera;
    state.current.home = home ?? camera;
    drawing.current?.redraw();
  });

  useImperativeHandle(
    ref,
    () => ({
      look: (next) => {
        driven.current = true;
        state.current.camera = next;
        drawing.current?.redraw();
      },
    }),
    [],
  );

  // Leaning: the view shifts a little with the mouse, and settles when it stops.
  useEffect(() => {
    if (!lean || level !== 'full') return;
    const now = state.current.lean;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    const settle = () => {
      now.x += (targetX - now.x) * 0.08;
      now.y += (targetY - now.y) * 0.08;
      drawing.current?.redraw();
      frame = Math.abs(targetX - now.x) + Math.abs(targetY - now.y) > 0.1 ? requestAnimationFrame(settle) : 0;
    };
    const point = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      // In a mirrored scene everything sideways is mirrored too.
      const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
      targetX = (event.clientX / window.innerWidth - 0.5) * -2 * lean * direction;
      targetY = (event.clientY / window.innerHeight - 0.5) * -lean;
      if (!frame) frame = requestAnimationFrame(settle);
    };
    window.addEventListener('pointermove', point, { passive: true });
    return () => {
      window.removeEventListener('pointermove', point);
      cancelAnimationFrame(frame);
      now.x = 0;
      now.y = 0;
    };
  }, [lean, level]);

  const look = useCallback(
    (width: number, height: number): Look =>
      name === 'rest'
        ? { heart: [0.5, 0.5], reach: (0.43 * Math.min(width, height)) / height, horizon: 0.64, story: MOMENT[(world ?? document.documentElement.dataset.world ?? 'original') as WorldId], walk: 0 }
        : through(state.current.camera, state.current.home, state.current.lean, width, height),
    [name, world],
  );

  return (
    <div className="scene" aria-hidden="true">
      <Drawing ref={drawing} world={world} look={look} size={name === 'rest' ? 'small' : 'large'} />
    </div>
  );
}
