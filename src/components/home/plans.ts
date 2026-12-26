import { linear, track, type Camera } from '@/design-system/space/camera';
import type { WalkMode, WalkPlan } from '@/design-system/space/walk';

/**
 * The walk on Home, in hundredths of a screen. A stop holds the screen between `from` and
 * `to`; `read` is where links to it land. Stops overlap: one is still leaving while the next
 * arrives. During the last screen the wall of the room comes up over the view.
 */
export const plans: { wide: WalkPlan; compact: WalkPlan } = {
  wide: {
    length: 446,
    stops: {
      door: { from: 0, to: 80, read: 0, until: 20 },
      work: { from: 30, to: 210, read: 122, until: 160 },
      path: { from: 164, to: 446, read: 224, until: 446 },
    },
  },
  compact: {
    length: 408,
    stops: {
      door: { from: 0, to: 70, read: 0, until: 20 },
      work: { from: 30, to: 188, read: 98, until: 138 },
      path: { from: 142, to: 408, read: 198, until: 408 },
    },
  },
};

/** Where each waymarker is at reading distance, the oldest first. */
export const reads = { wide: [224, 272, 320], compact: [198, 241, 284] } as const;

/** How far the view looks up: the horizon is at 58% of the screen, plus this. */
export const LOOK = { work: { wide: 0.25, compact: 0.35 }, path: { wide: 0.06, compact: 0.27 } } as const;

/** At the work the view moves aside on wide screens, so the lighthouse stands beside the list. */
const BESIDE = 0.075;

/** How far the wall has to be behind you before it can be put away. */
export const THROUGH = 0.9;

// Walking up to the door is a steady growth of the opening, then the pace picks up outside.
const walkUp = (end: number) => [0.18, 0.36, 0.52, 0.66, 0.78, 0.875].map((z, index) => [((index + 1) / 6) * end, z] as const);
const z = {
  wide: track([0, 0], ...walkUp(66), [118, 2], [160, 2.06], [224, 2.9], [350, 4.1], [446, 4.3]),
  compact: track([0, 0], ...walkUp(56), [94, 2], [138, 2.06], [198, 2.9], [306, 4], [408, 4.2]),
};
const toDoor = track([0, 0], [20, 0.36], [50, 0.95], [66, 1], [400, 1]);
// Out of the door you look up at the sky, then down at the jetty.
const look = {
  wide: track([62, 0], [112, LOOK.work.wide], [162, LOOK.work.wide], [214, LOOK.path.wide], [446, LOOK.path.wide]),
  compact: track([50, 0], [84, LOOK.work.compact], [140, LOOK.work.compact], [188, LOOK.path.compact], [408, LOOK.path.compact]),
};

const aside = track([74, 0], [116, BESIDE], [164, BESIDE], [216, 0], [446, 0]);

/**
 * Where the door is: how far beside the middle of the screen, on the side of its outer edge,
 * and how far you look down and to the side to see through it from where you start.
 */
export type Door = { x: number; tilt: number; pan: number };

export function cameraAt(position: number, mode: WalkMode, door: Door): Camera {
  const at = mode === 'compact' ? 'compact' : 'wide';
  const before = 1 - linear(0, 60, position);
  return {
    x: door.x * toDoor(position),
    y: 0,
    z: z[at](position),
    tilt: door.tilt * before + look[at](position),
    pan: door.pan * before + (at === 'wide' ? aside(position) : 0),
  };
}
