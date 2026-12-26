'use client';

import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { clamp, ease, linear, mix } from '@/design-system/space/camera';
import { clearPlace } from '@/design-system/space/place';
import { Stop, useWalk, useWalkStep, Walk, type WalkMode, type WalkPlan } from '@/design-system/space/walk';
import { doors } from '@/scenery/doors';
import Doorway from './Doorway';
import type { DoorPicture } from './pictures';

/**
 * The way in, in hundredths of a screen: you walk up to the door and through it, stand in the
 * picture for a moment, and then the calm wall of the study comes up over it.
 */
const WALK = { wide: 74, compact: 62 } as const;
const stop = (length: number): WalkPlan => ({ length, stops: { door: { from: 0, to: length, read: 0, until: length } } });
const plans = { wide: stop(188), compact: stop(172) };

/** The smallest hole in a wall, on the board of 800 × 850, and how tall they all are. */
const HOLE = { width: 380, height: 690 };

/** Everything the camera needs, read from the layout once per size. Across, plus is the side the door is on. */
type Place = {
  width: number; height: number;
  /** The middle of the door on the plane, and how far it is from the middle of the screen. */
  door: { x: number; y: number }; off: { x: number; y: number };
  /** One unit of the board. */
  unit: number;
  view: { width: number; height: number; x: number; y: number };
};

/**
 * The opening of a case study. Its name stands on a wall with a door in it, and what the study
 * is about stands in the door. As you walk, the door comes nearer, and you enter the picture.
 */
export default function CaseWalk({ picture, name, children }: { picture: DoorPicture; name: string; children: ReactNode }) {
  const { isRtl } = useLanguage();
  return (
    <Walk plans={plans} direction={isRtl ? -1 : 1} className="case-walk">
      <Stop name="door" id="start" marker={name} indoors className="case-door">
        <Approach picture={picture}>{children}</Approach>
      </Stop>
    </Walk>
  );
}

function Approach({ picture, children }: { picture: DoorPicture; children: ReactNode }) {
  const { world } = useWorld();
  const { direction } = useWalk();
  const { centre, depth } = doors[world];
  const plane = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const leaf = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const place = useRef<Place | null>(null);
  /** What was drawn last. */
  const now = useRef<{ position: number | null; mode: WalkMode }>({ position: null, mode: 'flow' });

  const draw = useCallback(() => {
    const { position, mode } = now.current;
    const [near, wall, picture, edge, hung] = [plane.current, board.current, view.current, reveal.current, leaf.current];
    const hinge = hung?.firstElementChild as HTMLElement | null;
    if (!near || !wall || !picture || !edge || !hung || !hinge) return;
    if (position === null || !place.current) {
      clearPlace(near, picture, edge, hung, words.current, shade.current);
      hinge.style.removeProperty('--open');
      near.style.removeProperty('--written');
      near.removeAttribute('data-inside');
      return;
    }
    const { width, height, door, off, unit, view: at } = place.current;
    const end = mode === 'compact' ? WALK.compact : WALK.wide;
    const walked = clamp(position / end);
    const beyond = Math.max(0, position - end) / 100;

    // The wall grows until its hole is wider and higher than the screen.
    const most = 1.3 * Math.max(width / (HOLE.width * unit), height / (HOLE.height * unit));
    const scale = most ** (walked ** 1.12);
    const z = 1 - 1 / scale;
    const middle = 1 - ease(0, 0.82, walked);
    const [doorX, doorY] = [off.x * middle, off.y * middle];

    near.style.transformOrigin = '0 0';
    near.style.transform = `translate3d(${(width / 2 + direction * doorX - door.x * scale).toFixed(1)}px, ${(height / 2 + doorY - door.y * scale).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;

    // What is further away than the face of the wall moves less than it does.
    const camera = { x: off.x - doorX / scale, y: off.y - doorY / scale };
    const eye = `${(400 * unit - off.x).toFixed(1)}px ${(centre[1] * unit - off.y).toFixed(1)}px`;
    const hang = (element: HTMLElement, distance: number, size: number) => {
      const within = (1 - z) / (distance - z);
      element.style.transformOrigin = eye;
      element.style.transform = `translate(${(camera.x * (1 - within)).toFixed(1)}px, ${(camera.y * (1 - within)).toFixed(1)}px) scale(${(size * within).toFixed(4)})`;
    };
    hang(edge, depth, 1);
    const inside = 1 + (depth - 1) * 0.4;
    hang(hung, inside, inside);
    hinge.style.setProperty('--open', mix(0.5, 1, ease(0, 0.42, walked)).toFixed(3));
    hinge.toggleAttribute('data-walking', position > 0);

    // The picture is close behind the wall. It grows with the door until it fills the screen,
    // and then only as much as one more step brings.
    const full = 1.08 * Math.max(width / at.width, height / at.height);
    const soft = (value: number) => (value ** -8 + full ** -8) ** (-1 / 8);
    const size = (soft(scale) / soft(1)) * (1 + 0.05 * linear(0, 1, beyond));
    const arrive = ease(0.1, 1, walked);
    const [w, h] = [at.width * size, at.height * size];
    const cover = (from: number, length: number, hole: number, centreAt: number, screen: number) =>
      Math.max(Math.min(from, Math.max(-screen / 2, centreAt - hole)), Math.min(screen / 2, centreAt + hole) - length);
    const target = { x: clamp(at.x, width / 2 / w, 1 - width / 2 / w), y: clamp(at.y, height / 2 / h, 1 - height / 2 / h) };
    const left = cover(doorX - mix(at.x, target.x, arrive) * w, w, 295 * unit * scale, doorX, width);
    const top = cover(doorY - mix(at.y, target.y, arrive) * h, h, 392 * unit * scale, doorY, height);
    picture.style.transform = `translate(${(at.x * at.width + (left - doorX) / scale).toFixed(2)}px, ${(at.y * at.height + (top - doorY) / scale).toFixed(2)}px) scale(${(size / scale).toFixed(5)})`;

    // What is written on the wall slides away beside you. On a phone it would pass under the
    // header, so there it goes sooner.
    const written = 1 - (mode === 'compact' ? linear(1.03, 1.3, scale) : linear(1.08, 1.55, scale));
    near.style.setProperty('--written', written.toFixed(3));
    if (words.current) words.current.style.pointerEvents = written < 0.5 ? 'none' : '';
    near.style.setProperty('--wall', (1 - linear(0.86, 1, walked)).toFixed(3));
    near.toggleAttribute('data-inside', walked >= 1);
    if (shade.current) shade.current.style.opacity = ease(0.3, 0.8, walked).toFixed(3);
  }, [centre, depth, direction]);

  useWalkStep((position, mode) => {
    now.current = { position, mode };
    draw();
  });

  useEffect(() => {
    const measure = () => {
      const [near, box, picture] = [plane.current, board.current, view.current];
      if (!near || !box || !picture) return;
      let left = 0;
      let top = 0;
      for (let node: HTMLElement | null = box; node && node !== near; node = node.offsetParent as HTMLElement | null) {
        left += node.offsetLeft;
        top += node.offsetTop;
      }
      const unit = box.offsetWidth / 800;
      // The board is mirrored as a whole in a page that reads from right to left.
      const door = { x: left + (direction === 1 ? centre[0] : 800 - centre[0]) * unit, y: top + centre[1] * unit };
      const [width, height] = [near.offsetWidth, near.offsetHeight];
      const styles = getComputedStyle(picture);
      place.current = {
        width, height, door, unit,
        off: { x: (door.x - width / 2) * direction, y: door.y - height / 2 },
        view: {
          width: picture.offsetWidth, height: picture.offsetHeight,
          // Where the stylesheet put it: the point of the picture that is in the middle of the door.
          x: -parseFloat(styles.translate.split(' ')[0]) / picture.offsetWidth || 0.5,
          y: -parseFloat(styles.translate.split(' ')[1]) / picture.offsetHeight || 0.5,
        },
      };
      draw();
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const element of [plane.current, board.current]) if (element) observer.observe(element);
    return () => observer.disconnect();
  }, [centre, draw, direction]);

  return (
    <>
      <div ref={plane} className="case-plane">
        <div className="case-stand">
          <div ref={words} className="case-words" data-fit="words">
            {children}
            {/* The least the door needs below the words, where it stands below them. */}
            <span className="case-reserve" data-fit-within />
          </div>
          <div className="case-doorway">
            <Doorway picture={picture} priority board={board} view={view} reveal={reveal} leaf={leaf} />
          </div>
        </div>
      </div>
      <div ref={shade} className="case-shade" aria-hidden="true" />
    </>
  );
}
