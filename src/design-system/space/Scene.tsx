'use client';

import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties, type Ref } from 'react';
import { useWorld } from '@/context/WorldContext';
import { fetchStandIns, loadedStandIns } from '@/scenery';
import { drawings } from '@/scenery/drawn';
import { hasPictures, pictureSets } from '@/scenery/pictures';
import type { WorldId } from '@/worlds/types';
import { presence, project, type Camera, type LayerDepth } from './camera';
import { useMotionLevel } from './motion';
import { Plate } from './Picture';
import { need, type Life } from './sheets';
import './space.css';

/** A picture of the world, by its name in the world's pictures.ts, or a drawing until there is one. */
export type SceneLayer = LayerDepth & {
  id: string;
  picture?: string;
  art?: ComponentType;
  /** Paints in front of the content instead of behind it. */
  front?: boolean;
  /** Left out on phones and struggling devices, to stay within six full-screen layers. */
  detail?: boolean;
  /** How a drawing lives. A picture says so itself. */
  life?: Life;
};

/**
 * walk: the home page. road: the same place without what is near, straight ahead for as long
 * as the page needs. rest: one still view, in a single picture.
 */
export type SceneName = 'walk' | 'road' | 'rest';

export type SceneHandle = { look: (camera: Camera) => void };

const STILL: Camera = { x: 0, y: 0, z: 0 };
/** Where the one still view of a drawn world is seen from. */
const REST: Camera = { x: 0, y: 0, z: 2 };

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function layersOf(world: WorldId, name: SceneName): readonly SceneLayer[] {
  if (!hasPictures(world)) return name === 'walk' ? drawings[world].layers : drawings[world].layers.filter(({ front, shown }) => !front && !shown);
  if (name === 'rest') return [{ id: 'rest', picture: 'rest', z: 100 }];
  return Object.entries(pictureSets[world].files).flatMap(([id, { depth }]) =>
    depth && !(name === 'road' && (depth.front || depth.shown)) ? [{ ...depth, id, picture: id }] : [],
  );
}

/** The blurred stand-ins of a world's pictures. The scene doesn't wait for them. */
function useStandIns(world: WorldId) {
  const [, setLoaded] = useState(0);
  const known = !hasPictures(world) || loadedStandIns(world);
  useEffect(() => {
    if (known) return;
    let current = true;
    void fetchStandIns(world).then(() => {
      if (current) setLoaded((count) => count + 1);
    });
    return () => {
      current = false;
    };
  }, [world, known]);
}

/** False until the first screen is complete or you set off: what comes later can wait. */
function useLater() {
  const [later, setLater] = useState(false);
  useEffect(() => {
    let timer = 0;
    const go = () => setLater(true);
    const settle = () => {
      timer = window.setTimeout(go, 1200);
    };
    if (document.readyState === 'complete') settle();
    else window.addEventListener('load', settle, { once: true });
    window.addEventListener('scroll', go, { once: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', settle);
      window.removeEventListener('scroll', go);
    };
  }, []);
  return later;
}

/** The sky is 140% of the scene. */
const tilted = ({ tilt = 0 }: Camera) => `translateY(${((tilt * 100) / 1.4).toFixed(2)}%)`;

/** How a layer looks from here. Nothing is left on the screen that can't be seen. */
function pose(layer: SceneLayer, camera: Camera, home: Pick<Camera, 'x' | 'y'>, leanX = 0, leanY = 0): CSSProperties {
  const opacity = presence(layer.shown, camera.z);
  if (opacity <= 0 || layer.z - camera.z <= 0.08) return { visibility: 'hidden' };
  const { scale, x, y, distance } = project(layer, camera, home);
  // Relative to what you are reading, one unit away, so the text itself stays put.
  const parallax = 1 - 1 / Math.max(0.5, distance);
  return {
    visibility: 'visible',
    opacity: opacity === 1 ? '' : opacity.toFixed(3),
    transform: `translate3d(calc(${(x * 100).toFixed(3)}cqw + ${(leanX * parallax).toFixed(2)}px), calc(${(y * 100).toFixed(3)}cqh + ${(leanY * parallax).toFixed(2)}px), 0) scale(${scale.toFixed(4)})`,
  };
}

/**
 * The world behind (and in front of) a stretch of page. Purely decorative, and hidden from
 * assistive technology.
 *
 * Every scene is composed for a page that reads from left to right. In a page that reads
 * from right to left the stylesheet mirrors the whole scene, so its numbers never change.
 *
 * `home` is the camera's sideways resting point: the layers are drawn for it.
 */
export default function Scene({
  name = 'walk',
  side = 'back',
  camera: view,
  home,
  ref,
  lean = 0,
  world: shown,
}: {
  /** Shows another world. Put data-world with the same id on an ancestor for its colours. */
  world?: WorldId;
  name?: SceneName;
  side?: 'back' | 'front';
  /** The view to start from, and the only view when nothing drives the camera. */
  camera?: Camera;
  home?: Pick<Camera, 'x' | 'y'>;
  ref?: Ref<SceneHandle>;
  /** How far, in pixels, leaning moves the view. */
  lean?: number;
}) {
  const { world: here } = useWorld();
  const world = shown ?? here;
  const drawn = !hasPictures(world);
  const camera = view ?? (drawn && name !== 'walk' ? REST : STILL);
  useStandIns(world);
  const level = useMotionLevel();
  const root = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const state = useRef({ camera, home: home ?? camera, leanX: 0, leanY: 0 });
  const driven = useRef(false);
  const later = useLater();
  const mine = (layer: SceneLayer) => Boolean(layer.front) === (side === 'front') && !(layer.detail && level === 'light');
  const layers = layersOf(world, name).filter(mine);
  const board = name === 'rest' ? undefined : 'scene';

  const draw = () => {
    if (!root.current) return;
    const elements = root.current.querySelectorAll<HTMLElement>(':scope > .scene-layer');
    const { camera: from, home: base, leanX, leanY } = state.current;
    if (sky.current) sky.current.style.transform = tilted(from);
    layers.forEach((layer, index) => {
      const next = pose(layer, from, base, leanX, leanY);
      if (!elements[index]) return;
      Object.assign(elements[index].style, next);
      elements[index].toggleAttribute('data-gone', next.visibility === 'hidden');
    });
  };
  const latest = useRef(draw);
  useBrowserLayoutEffect(() => {
    latest.current = draw;
    if (!driven.current) state.current.camera = camera;
    state.current.home = home ?? camera;
    draw();
  });

  useImperativeHandle(
    ref,
    () => ({
      look: (next) => {
        driven.current = true;
        state.current.camera = next;
        latest.current();
      },
    }),
    [],
  );

  // Leaning: the view shifts a little with the mouse, and settles when it stops.
  useEffect(() => {
    if (!lean || level !== 'full') return;
    const now = state.current;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    const settle = () => {
      now.leanX += (targetX - now.leanX) * 0.08;
      now.leanY += (targetY - now.leanY) * 0.08;
      latest.current();
      frame = Math.abs(targetX - now.leanX) + Math.abs(targetY - now.leanY) > 0.1 ? requestAnimationFrame(settle) : 0;
    };
    const point = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      // In a mirrored scene everything sideways is mirrored too.
      const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
      targetX = (event.clientX / window.innerWidth - 0.5) * 2 * lean * direction;
      targetY = (event.clientY / window.innerHeight - 0.5) * lean;
      if (!frame) frame = requestAnimationFrame(settle);
    };
    window.addEventListener('pointermove', point, { passive: true });
    return () => {
      window.removeEventListener('pointermove', point);
      cancelAnimationFrame(frame);
      now.leanX = 0;
      now.leanY = 0;
    };
  }, [lean, level]);

  // What another world or another light would need to show here, right now.
  const wanted = useRef<Parameters<typeof need>[0]>(() => []);
  useEffect(() => {
    wanted.current = (next) =>
      shown || root.current?.hasAttribute('data-asleep')
        ? []
        : layersOf(next, name)
            .filter((layer) => layer.picture && mine(layer) && presence(layer.shown, state.current.camera.z) > 0)
            .map((layer) => ({ name: layer.picture!, board }));
  });
  useEffect(() => need((next) => wanted.current(next)), []);

  // Loops rest whenever the scene is off screen.
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute('data-asleep', !entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className={`scene scene--${side}`} aria-hidden="true" data-drawn={drawn ? world : undefined} data-themed={shown ? '' : undefined}>
      {side === 'back' && <div ref={sky} className="scene-sky" style={{ transform: tilted(camera) }} />}
      {layers.map((layer) => (
        <div
          key={`${world}-${layer.id}`}
          className={`scene-layer scene-layer--${name === 'rest' && layer.picture ? 'rest' : layer.id}`}
          data-life={layer.life}
          style={pose(layer, camera, home ?? camera)}
        >
          {layer.art ? (
            <layer.art />
          ) : (
            ((ref && later) || presence(layer.shown, camera.z) > 0) && (
              <Plate world={world} name={layer.picture!} board={board} lazy={!ref || layer.detail} />
            )
          )}
        </div>
      ))}
    </div>
  );
}
