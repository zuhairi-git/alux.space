'use client';

import { useCallback, useEffect, useRef, type CSSProperties } from 'react';
import { getButtonClassName } from '@/components/ui/button-classes';
import { useWorld } from '@/context/WorldContext';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { beside, ease, linear, VANISH } from '@/design-system/space/camera';
import { clearPlace } from '@/design-system/space/place';
import Scene from '@/design-system/space/Scene';
import { Stop, useWalk, useWalkStep } from '@/design-system/space/walk';
import Wall from '@/design-system/space/Wall';
import { doors } from '@/scenery/doors';
import { marked } from '@/utils/marked';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';
import { cameraAt, THROUGH, type Door as DoorPlace } from './plans';

/** Where the boathouse stands. The same in every language. */
const COORDINATES = '60.17° N 24.94° E';

/**
 * Stop 1. You stand in front of a wall with a door in it, and the opening grows as you walk.
 * Everything here lies on one plane, which is stretched around your eye.
 */
export default function Door({
  name,
  copy,
  marker,
  place,
  onMeasure,
}: {
  name: string;
  copy: HomeLocaleCopy['door'];
  marker: string;
  place: DoorPlace;
  onMeasure: (door: DoorPlace) => void;
}) {
  const { world } = useWorld();
  const { mode, direction } = useWalk();
  const { trackEvent } = useAnalyticsTracking();
  const { centre, depth, leaf: hanging, sight } = doors[world];
  const plane = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const leaf = useRef<HTMLDivElement>(null);
  const eye = useRef({ x: 0, y: 0 });
  const welcomed = useRef(false);
  /** The position that was drawn last. */
  const now = useRef(0);

  /** Draws the wall, what hangs in it and its far edge as seen from `position`. */
  const draw = useCallback(
    (position: number) => {
      now.current = position;
      const near = plane.current;
      const [edge, hung] = [reveal.current, leaf.current];
      const hinge = hung?.firstElementChild as HTMLElement | null;
      if (!near || !edge || !hung || !hinge) return;
      // The door opens fully before you walk through it. Setting off cuts its welcome short.
      if (position > 0) hinge.style.setProperty('--open', ease(0, 33, position).toFixed(3));
      else hinge.style.removeProperty('--open');
      hinge.toggleAttribute('data-walking', position > 0);
      if (position > 1 && !welcomed.current) {
        welcomed.current = true;
        hinge.getAnimations({ subtree: true }).forEach((animation) => animation.updatePlaybackRate(4));
      }
      const camera = cameraAt(position, mode, place);
      const { offsetWidth: width, offsetHeight: height } = near;
      near.toggleAttribute('data-behind', camera.z >= THROUGH);
      if (camera.z >= THROUGH) return;
      const scale = 1 / (1 - camera.z);
      const { x, y } = eye.current;
      const within = (distance: number) => (1 - camera.z) / (distance - camera.z);
      // The board is mirrored as a whole, so what hangs in it always moves the same way.
      const set = (element: HTMLElement, distance: number, size: number) => {
        element.style.transform = `translate(${(camera.x * width * (1 - within(distance))).toFixed(1)}px, 0) scale(${(size * within(distance)).toFixed(4)})`;
      };
      near.style.transformOrigin = `${x}px ${y}px`;
      near.style.transform =
        position === 0
          ? ''
          : `translate3d(${(-direction * camera.x * width * scale).toFixed(1)}px, ${(((camera.tilt ?? 0) - place.tilt) * height).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      set(edge, depth, 1);
      // The leaf hangs inside the wall and is drawn as you see it from where you start.
      const inside = 1 + (depth - 1) * 0.4;
      set(hung, inside, inside);
      // Everything written on the wall slides away beside you.
      // On a phone it would pass under the header, so there it goes sooner.
      const written = 1 - (mode === 'compact' ? linear(1.03, 1.3, scale) : linear(1.06, 1.5, scale));
      near.style.setProperty('--written', written.toFixed(3));
      if (words.current) words.current.style.pointerEvents = written < 0.5 ? 'none' : '';
    },
    [place, mode, direction, depth],
  );

  useWalkStep((position) => {
    if (position === null) clearPlace(plane.current, words.current);
    draw(position ?? 0);
  });

  // The world decides where in the wall the door is, and the layout decides how big it is.
  useEffect(() => {
    const measure = () => {
      const near = plane.current;
      const box = board.current;
      if (!near || !box || !reveal.current || !leaf.current) return;
      let left = 0;
      let top = 0;
      for (let node: HTMLElement | null = box; node && node !== near; node = node.offsetParent as HTMLElement | null) {
        left += node.offsetLeft;
        top += node.offsetTop;
      }
      const unit = box.offsetWidth / 800;
      const at = (x: number) => (left + (direction === 1 ? x : 800 - x) * unit) / near.offsetWidth;
      const door = { x: at(centre[0]), y: (top + centre[1] * unit) / near.offsetHeight };
      // On a phone the door is low on the screen, so you start out looking down at it.
      const tilt = near.offsetWidth < 768 ? Math.max(0, door.y - VANISH.y + 0.05) : 0;
      eye.current = { x: near.offsetWidth * VANISH.x, y: near.offsetHeight * (VANISH.y + tilt) };
      const inBoard = direction === 1 ? eye.current.x - left : left + box.offsetWidth - eye.current.x;
      reveal.current.style.transformOrigin = leaf.current.style.transformOrigin = `${inBoard}px ${eye.current.y - top}px`;
      // Beside the leaf you see only a part of the view: the part with what you walk toward.
      const gap = centre[0] - (hanging.hinge - centre[0]) * hanging.ajar;
      const pan = (at(gap) - VANISH.x) * direction - beside(sight, near.offsetWidth, near.offsetHeight);
      const next = { x: (door.x - VANISH.x) * direction, tilt, pan: Math.max(-0.24, Math.min(0.24, pan)) };
      if (Math.abs(next.x - place.x) + Math.abs(next.tilt - place.tilt) + Math.abs(next.pan - place.pan) > 0.001) onMeasure(next);
      else draw(now.current);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (board.current) observer.observe(board.current);
    return () => observer.disconnect();
  }, [centre, hanging, sight, direction, place, draw, onMeasure]);

  const lines = copy.headline.split('\n');
  return (
    <Stop
      name="door"
      id="door"
      marker={marker}
      label={marker}
      indoors
      className="home-door"
      scene={
        <div className="stop-scene">
          <Scene camera={{ x: 0, y: 0, z: 0, tilt: place.tilt, pan: place.pan }} home={{ x: place.x, y: 0 }} />
        </div>
      }
    >
      <div className="door-plane" ref={plane}>
        <div className="door-grid door-reach">
          <div className="door-visual">
            <div className="door-board" ref={board} style={{ '--far': depth } as CSSProperties}>
              <div className="door-far" ref={reveal}>
                <Wall part="reveal" />
              </div>
              <div className="door-leaf" ref={leaf} aria-hidden="true">
                <span className="door-hinge">
                  <Wall part="leaf" />
                </span>
              </div>
              <Wall part="face" />
              <span className="door-light" aria-hidden="true">
                <span className="door-swell">
                  <Wall part="spill" />
                </span>
              </span>
              {/* For the mouse only: the button beside it goes to the same place. */}
              <span className="door-touch" aria-hidden="true" onClick={() => words.current?.querySelector('a')?.click()} />
            </div>
          </div>
          <div className="door-copy" ref={words} data-fit-within>
            <p className="home-eyebrow">
              {name} <span aria-hidden="true">/</span> {copy.place}
            </p>
            <h1 className="door-title">
              {lines.map((line, index) => (
                <span key={line}>
                  {marked(line)}
                  {index < lines.length - 1 && ' '}
                </span>
              ))}
            </h1>
            <p className="door-body">{copy.body}</p>
            <a href="#work" className={getButtonClassName({ size: 'lg' })} onClick={() => trackEvent('cta_view_work', 'home')}>
              {copy.action}
            </a>
          </div>
          <p className="door-follow">{copy.follow}</p>
        </div>
        <div className="door-strip">
          <span>
            <bdi>01</bdi> / {marker}
          </span>
          <a href="#work">
            {copy.scroll}
            <svg viewBox="0 0 12 18" width="12" height="18" fill="none" aria-hidden="true">
              <path d="M6 0v16M1 11l5 5.5L11 11" stroke="currentColor" />
            </svg>
          </a>
          <bdi dir="ltr">{COORDINATES}</bdi>
        </div>
      </div>
    </Stop>
  );
}
