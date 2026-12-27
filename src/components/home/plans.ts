import { ease, linear, project, track, type Camera } from '@/design-system/space/camera';
import type { WalkMode, WalkPlan } from '@/design-system/space/walk';
import { HEART } from '@/scenery/doors';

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
  work: { wide: 0.25, compact: 0.54 },
  path: { wide: 0.23, compact: 0.38 },
  about: { wide: 0.3, compact: 0.4 },
  skills: { wide: 0.28, compact: 0.36 },
  voices: { wide: 0.36, compact: 0.5 },
  writing: { wide: 0.39, compact: 0.44 },
} as const;

/** Which part of the story stands behind each stop when nothing moves. */
export const MOMENT = { work: 0.12, path: 0.34, about: 0.42, skills: 0.56, voices: 0.75, writing: 0.9 } as const;

/** How far beside the middle of a wide screen the heart of the scene is, so there is room for the words. */
const BESIDE = 0.315;

/** How far the wall has to be behind you before it can be put away. */
export const THROUGH = 0.9;

// Walking up to the door is a steady growth of the opening, then the pace picks up outside.
const walkUp = (end: number) => [0.18, 0.36, 0.52, 0.66, 0.78, 0.875].map((z, index) => [((index + 1) / 6) * end, z] as const);
const z = {
  wide: track([0, 0], ...walkUp(66), [118, 2], [160, 2.06], [224, 2.9], [330, 3.5], [392, 3.65], [946, 4.1]),
  compact: track([0, 0], ...walkUp(56), [94, 2], [138, 2.06], [198, 2.9], [292, 3.8], [350, 4.05], [856, 4.7]),
};
const toDoor = track([0, 0], [20, 0.36], [50, 0.95], [66, 1], [400, 1]);
// Out of the door you look up at the sky, then down along the way, and from there up again, step by step.
const looking = (at: 'wide' | 'compact', out: number) => {
  const { stops, length } = plans[at];
  const still = (['work', 'path', 'about', 'skills', 'voices', 'writing'] as const).flatMap((name) => {
    const { read, until } = stops[name];
    return [[read - 8, LOOK[name][at]], [until, LOOK[name][at]]] as const;
  });
  return track([out, 0], ...still, [length, LOOK.writing[at]]);
};
const look = { wide: looking('wide', 62), compact: looking('compact', 50) };

const aside = track([60, 0], [112, 1], [946, 1]);

/**
 * Where the door is: how far beside the middle of the screen, on the side of its outer edge,
 * and how far you look down and to the side to see through it from where you start. `across` is
 * where the heart of the scene is by itself, beside the middle. On a low phone the words reach further
 * down, so you look up a bit more: `low`.
 */
export type Door = { x: number; tilt: number; pan: number; across: number; low: number };

/** While Ali is there, nothing stands behind him: what the scene is about is gone before he comes, and back after he has left. */
const alone = (at: 'wide' | 'compact', position: number) => {
  const { path, about } = plans[at].stops;
  return ease(path.until - 8, about.read - 46, position) - ease(about.until + 27, about.until + 50, position);
};

export function cameraAt(position: number, mode: WalkMode, door: Door): Camera {
  const at = mode === 'compact' ? 'compact' : 'wide';
  const before = 1 - linear(0, 60, position);
  const camera = { x: door.x * toDoor(position), y: 0, z: z[at](position) };
  return {
    ...camera,
    open: alone(at, position),
    story: position / plans[at].length,
    tilt: door.tilt * before + look[at](position) + (at === 'compact' ? door.low * (1 - before) : 0),
    pan: door.pan * before + (at === 'wide' ? aside(position) * (BESIDE - door.across * project(HEART, camera, camera).scale) : 0),
  };
}
