import type { WorldId } from '@/worlds/types';

export type Point = readonly [x: number, y: number];

/**
 * An opening is a hole in a wall, on a board of 800 × 850. Its sill is where the floor begins.
 * Its outline belongs to that world.
 */
export type Door = {
  /** The outline of the hole. */
  path: string;
  /** The point you walk toward. */
  centre: Point;
  /** How far away the outer edge of the wall is, with its near face at 1. */
  depth: number;
  /** Where the wall meets the floor. */
  sill: number;
  /** It stands on the floor with its full width, so you see the ground in it. */
  threshold?: boolean;
  /** Where the way ahead meets the horizon, across the screen. Everything along the path comes from there. */
  way: { wide: number; compact: number };
};

const shared = { sill: 790, depth: 1.055, way: { wide: 0.63, compact: 0.56 } } as const;

export const doors: Readonly<Record<WorldId, Door>> = {
  /* A page with a round top. */
  original: { path: 'M150 790V402A250 250 0 0 1 650 402V790Z', centre: [400, 440], threshold: true, ...shared },
  /* An orbit, seen from a little below. */
  nebula: { path: 'M400 92C566 92 662 238 662 430S562 774 400 774S138 622 138 430S234 92 400 92Z', centre: [400, 433], ...shared },
  /* A comic panel, cut out askew. */
  multiverse: { path: 'M122 768L174 104L688 62L638 768Z', centre: [405, 420], ...shared },
  /* A hexagon. */
  hextech: { path: 'M400 110L677 270V590L400 750L123 590V270Z', centre: [400, 430], ...shared },
  /* A circle that everything turns around. */
  trisolaris: { path: 'M400 162A288 288 0 0 1 400 738A288 288 0 0 1 400 162Z', centre: [400, 450], ...shared },
};

/** What each scene is about: where its middle is on the board of the scene, how far away it is and how far it reaches. The walk begins with it in the opening. */
export const HEART = { x: 1190, y: 362, z: 20, at: 2.3, reach: 330 } as const;
