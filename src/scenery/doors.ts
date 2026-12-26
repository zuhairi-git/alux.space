import type { WorldId } from '@/worlds/types';

export type Point = readonly [x: number, y: number];

/**
 * A door is a hole in a wall, on a board of 800 × 850. Its sill is where the floor begins.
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
  leaf: {
    /** The upright it hangs on. */
    hinge: number;
    /** How much of the opening the ajar leaf of the picture covers: 1 is a closed door. */
    ajar: number;
  };
  /** What you see through it first, on the board of the scene: the walk begins with it in the opening. */
  sight: number;
  /** Where the way ahead meets the horizon, across the screen. Everything along the path comes from there. */
  way: { wide: number; compact: number };
  jetty: JettyEdge;
};

/**
 * The side of the jetty where the lantern posts stand, on the board of the scene: a point near
 * you and one far out, and where the camera was when the picture was made.
 */
export type JettyEdge = { at: number; near: Point; far: Point };

/** The painted one. */
const painted: JettyEdge = { at: 2.3, near: [797, 1005], far: [984, 742] };
/** The one the drawn worlds share (drawn/shore.tsx). */
const drawn: JettyEdge = { at: 2, near: [759, 1180], far: [992, 614] };

export const doors: Readonly<Record<WorldId, Door>> = {
  /* The red door of a boathouse, hung on the right, under a shallow curve. */
  original: { path: 'M140 790V196Q400 62 660 196V790Z', centre: [400, 452], depth: 1.12, sill: 790, leaf: { hinge: 660, ajar: 0.42 }, sight: 1130, way: { wide: 0.63, compact: 0.56 }, jetty: painted },
  /* A leaning opening like a sail, in the hull of a ship under the clouds. */
  nebula: { path: 'M150 790C120 520 150 260 330 96C420 30 560 60 610 180C665 330 665 580 650 790Z', centre: [400, 452], depth: 1.12, sill: 790, leaf: { hinge: 654, ajar: 0.42 }, sight: 1130, way: { wide: 0.63, compact: 0.56 }, jetty: drawn },
  /* A printed panel, cut out askew. */
  multiverse: { path: 'M118 790L172 118L690 74L640 790Z', centre: [400, 452], depth: 1.1, sill: 790, leaf: { hinge: 664, ajar: 0.42 }, sight: 1130, way: { wide: 0.63, compact: 0.56 }, jetty: drawn },
  /* A workshop gate with cut corners. */
  hextech: { path: 'M140 790V262L272 92H528L660 262V790Z', centre: [400, 452], depth: 1.14, sill: 790, leaf: { hinge: 660, ajar: 0.42 }, sight: 1130, way: { wide: 0.63, compact: 0.56 }, jetty: drawn },
  /* A tall, narrow slab of light. */
  trisolaris: { path: 'M210 790V84H590V790Z', centre: [400, 452], depth: 1.14, sill: 790, leaf: { hinge: 590, ajar: 0.42 }, sight: 1130, way: { wide: 0.63, compact: 0.56 }, jetty: drawn },
};
