import { linear, track, type Camera } from '@/design-system/space/camera';
import type { WalkMode, WalkPlan } from '@/design-system/space/walk';

/**
 * The walk on Home, in hundredths of a screen. A stop holds the screen between `from` and
 * `to`; `read` is where links to it land, `until` how long it stays. Stops overlap: one is
 * still leaving while the next arrives. At the end the view dissolves into the closing shot.
 */
export const plans: { wide: WalkPlan; compact: WalkPlan } = {
  wide: {
    length: 946,
    stops: {
      door: { from: 0, to: 80, read: 0, until: 20 },
      work: { from: 30, to: 210, read: 122, until: 160 },
      path: { from: 164, to: 372, read: 224, until: 330 },
      about: { from: 332, to: 474, read: 392, until: 428 },
      skills: { from: 430, to: 692, read: 482, until: 650 },
      voices: { from: 652, to: 818, read: 702, until: 776 },
      writing: { from: 776, to: 896, read: 826, until: 856 },
    },
  },
  compact: {
    length: 856,
    stops: {
      door: { from: 0, to: 70, read: 0, until: 20 },
      work: { from: 30, to: 188, read: 98, until: 138 },
      path: { from: 142, to: 334, read: 198, until: 292 },
      about: { from: 294, to: 422, read: 350, until: 380 },
      skills: { from: 380, to: 622, read: 428, until: 578 },
      voices: { from: 580, to: 742, read: 626, until: 700 },
      writing: { from: 700, to: 812, read: 748, until: 774 },
    },
  },
};

/** Where each thing of a stop is at reading distance, in the order you meet them. */
export const reads = {
  wide: { path: [224, 272, 320], about: [392], skills: [482, 530, 578, 626], voices: [702, 752], writing: [826] },
  compact: { path: [198, 241, 284], about: [350], skills: [428, 471, 514, 557], voices: [626, 676], writing: [748] },
} as const;
export type Reading = keyof (typeof reads)['wide'];

/** The stretch over which the walk dissolves into the shot behind it. home.css keeps that shot still for as long. */
export const DISSOLVE = 60;

/** How far the view looks up: the horizon is at 58% of the screen, plus this. The more there is to read, the more sky. */
export const LOOK = {
  work: { wide: 0.25, compact: 0.35 },
  path: { wide: 0.06, compact: 0.27 },
  // The light in the distance is right behind Ali, not above his head.
  about: { wide: 0.32, compact: 0.35 },
  skills: { wide: 0.28, compact: 0.36 },
  voices: { wide: 0.36, compact: 0.38 },
  writing: { wide: 0.39, compact: 0.39 },
} as const;

/** At the work the view moves aside on wide screens, so the lighthouse stands beside the list. */
const BESIDE = 0.075;

/** How far the wall has to be behind you before it can be put away. */
export const THROUGH = 0.9;

// Walking up to the door is a steady growth of the opening, then the pace picks up outside.
const walkUp = (end: number) => [0.18, 0.36, 0.52, 0.66, 0.78, 0.875].map((z, index) => [((index + 1) / 6) * end, z] as const);
const z = {
  wide: track([0, 0], ...walkUp(66), [118, 2], [160, 2.06], [224, 2.9], [330, 3.9], [392, 4.15], [946, 4.8]),
  compact: track([0, 0], ...walkUp(56), [94, 2], [138, 2.06], [198, 2.9], [292, 3.8], [350, 4.05], [856, 4.7]),
};
const toDoor = track([0, 0], [20, 0.36], [50, 0.95], [66, 1], [400, 1]);
// Out of the door you look up at the sky, then down at the jetty, and from there up again, step by step.
const looking = (at: 'wide' | 'compact', out: number) => {
  const { stops, length } = plans[at];
  const still = (['work', 'path', 'about', 'skills', 'voices', 'writing'] as const).flatMap((name) => {
    const { read, until } = stops[name];
    return [[read - 8, LOOK[name][at]], [until, LOOK[name][at]]] as const;
  });
  return track([out, 0], ...still, [length, LOOK.writing[at]]);
};
const look = { wide: looking('wide', 62), compact: looking('compact', 50) };

const aside = track([74, 0], [116, BESIDE], [164, BESIDE], [216, 0], [946, 0]);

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
