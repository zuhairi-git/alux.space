/**
 * The camera behind every scene. Distances share one unit: the wall you start in front
 * of is 1 away, and `z` is how far you have walked from there.
 *
 * Each layer is a flat drawing at a real distance. Projecting layers one by one, instead
 * of nesting them in a 3D space, keeps every layer a plain rectangle for the graphics
 * card and lets each be drawn at the size it has when you look at it longest.
 */
export type Camera = {
  x: number; y: number; z: number;
  /** Looking up or down: moves the whole view by this fraction of the screen. */
  tilt?: number;
  /** Looking to the side: the same, across. */
  pan?: number;
  /** 1: only the open landscape is there. What the scene is about is out of sight. */
  open?: number;
  /** Which part of the world's story you are in: 0 at the door, 1 at the end of the walk. */
  story?: number;
};

/** The point everything recedes to, as fractions of the screen. space.css uses the same. */
export const VANISH = { x: 0.5, y: 0.58 } as const;

/** The board of the scene on a screen: how large one of its units is, and what stands in the middle. */
export function boardOn(width: number, height: number) {
  const upright = width <= height;
  return {
    unit: upright ? 0.00057 * height : Math.max(0.001 * height, 0.00056 * width),
    middle: upright ? (width < 700 ? 1190 : 928) : 800,
  };
}

/** How far from the vanishing point something on the board of the scene is, as fractions of the screen, at the size it was made for. */
export function sighted({ x, y }: { x: number; y: number }, width: number, height: number) {
  const { unit, middle } = boardOn(width, height);
  return { x: ((x - middle) * unit) / width, y: ((y - 580) * unit) / height };
}

export type LayerDepth = {
  /** Distance from the starting point. */
  z: number;
  /** The camera position this layer was drawn for: its scale is 1 there. */
  at?: number;
  /** Camera range in which the layer exists: hidden before, faded in, faded out, hidden after. */
  shown?: readonly [from: number, solid: number, fading: number, gone: number];
};

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
/** 0…1 between two points on the walk, with soft ends. */
export const ease = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};
/** The same without softening, for things that must follow the scroll exactly. */
export const linear = (from: number, to: number, value: number) => clamp((value - from) / (to - from));

/**
 * A smooth line through keyframes [position, value] that never overshoots them. It only
 * rests where two neighbouring keys hold the same value, so a walk doesn't stutter.
 */
export function track(...keys: readonly (readonly [number, number])[]) {
  const slopes = keys.slice(1).map(([at, value], index) => (value - keys[index][1]) / (at - keys[index][0]));
  const tangents = keys.map((_, index) => {
    if (index === 0) return slopes[0];
    if (index === keys.length - 1) return slopes[index - 1];
    const [before, after] = [slopes[index - 1], slopes[index]];
    return before * after <= 0 ? 0 : 2 / (1 / before + 1 / after);
  });
  return (position: number) => {
    if (position <= keys[0][0]) return keys[0][1];
    for (let index = 1; index < keys.length; index++) {
      const [end, to] = keys[index];
      if (position > end) continue;
      const [start, from] = keys[index - 1];
      const span = end - start;
      const t = (position - start) / span;
      const u = 1 - t;
      return u * u * (1 + 2 * t) * from + t * t * (3 - 2 * t) * to + t * u * u * span * tangents[index - 1] - t * t * u * span * tangents[index];
    }
    return keys[keys.length - 1][1];
  };
}

/** Where a layer sits on the screen. x and y are fractions of the viewport. */
export function project({ z, at = 0 }: LayerDepth, camera: Camera, home: Pick<Camera, 'x' | 'y'>) {
  const distance = Math.max(0.05, z - camera.z);
  return {
    scale: (z - at) / distance,
    x: (home.x - camera.x) / distance + (camera.pan ?? 0),
    y: (home.y - camera.y) / distance + (camera.tilt ?? 0),
    distance,
  };
}

export function presence(shown: LayerDepth['shown'], z: number) {
  if (!shown) return 1;
  const [from, solid, fading, gone] = shown;
  return z <= from && from > 0 ? 0 : z < solid ? linear(from, solid, z) : 1 - linear(fading, gone, z);
}
