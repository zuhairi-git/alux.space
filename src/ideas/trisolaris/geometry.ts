export type Point = { x: number; y: number };
export type Three = [Point, Point, Point];
/** Where the middle of a body may be. */
export type Bounds = { left: number; right: number; top: number; bottom: number };

/** The three sides, as the bodies at their ends. Body n is not on side n. */
export const SIDES = [[1, 2], [2, 0], [0, 1]] as const;

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};
export const between = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

export type Reading = {
  sides: [number, number, number];
  mean: number;
  /** How far the side that differs most is from the mean, as a part of it. 0 is an equal triangle. */
  off: number;
  centre: Point;
  /** Of the circle that touches the middle of every side when they are equal: the course of the product. */
  radius: number;
  /** The side whose ends are closest together. */
  closest: 0 | 1 | 2;
};

export function read(bodies: Three): Reading {
  const sides = SIDES.map(([a, b]) => between(bodies[a], bodies[b])) as Reading['sides'];
  const mean = (sides[0] + sides[1] + sides[2]) / 3;
  return {
    sides,
    mean,
    off: Math.max(...sides.map((side) => Math.abs(side - mean))) / mean,
    centre: { x: (bodies[0].x + bodies[1].x + bodies[2].x) / 3, y: (bodies[0].y + bodies[1].y + bodies[2].y) / 3 },
    radius: mean / (2 * Math.sqrt(3)),
    closest: sides.indexOf(Math.min(...sides)) as Reading['closest'],
  };
}

/** 0 when the pulls are uneven, 1 in balance. `fair` is the smallest side with room for the orbit. */
export const balanceOf = ({ off, mean }: Reading, fair: number) => (1 - smooth((off - 0.08) / 0.28)) * smooth((mean / fair - 0.78) / 0.2);

/** The two places where a third body makes an equal triangle with a and b. */
export function apexes(a: Point, b: Point): [Point, Point] {
  const rise = Math.sqrt(3) / 2;
  const [x, y] = [(a.x + b.x) / 2, (a.y + b.y) / 2];
  const [across, down] = [(b.y - a.y) * rise, (b.x - a.x) * rise];
  return [{ x: x + across, y: y - down }, { x: x - across, y: y + down }];
}

export const within = (point: Point, { left, right, top, bottom }: Bounds): Point => ({ x: clamp(point.x, left, right), y: clamp(point.y, top, bottom) });

/** The nearest place to `wanted` that is on the stage and clear of the other two, or null when there is none close by. */
export function clearPlace(wanted: Point, others: readonly Point[], room: number, bounds: Bounds): Point | null {
  let place = within(wanted, bounds);
  for (let turn = 0; turn < 8; turn++) {
    const near = others.find((other) => between(place, other) < room - 0.5);
    if (!near) return place;
    const distance = between(place, near) || 1;
    place = within({ x: near.x + ((place.x - near.x || 1) / distance) * room, y: near.y + ((place.y - near.y) / distance) * room }, bounds);
  }
  return null;
}

/** Brings the three on the stage without changing their shape. */
export function moveInside(points: Three, bounds: Bounds) {
  const reach = (values: number[], low: number, high: number) => {
    const [least, most] = [Math.min(...values), Math.max(...values)];
    const scale = Math.min(1, (high - low) / (most - least || 1));
    return { scale, shift: (size: number) => Math.max(0, low - least * size) || Math.min(0, high - most * size) };
  };
  const across = reach(points.map(({ x }) => x), bounds.left, bounds.right);
  const down = reach(points.map(({ y }) => y), bounds.top, bounds.bottom);
  const scale = Math.min(across.scale, down.scale);
  const [x, y] = [across.shift(scale), down.shift(scale)];
  points.forEach((point) => Object.assign(point, { x: point.x * scale + x, y: point.y * scale + y }));
}

/** Where one body balances the other two best, among all the places it can stand. */
export function bestPlace(body: number, bodies: Three, fair: number, room: number, bounds: Bounds): Point {
  const others = bodies.filter((_, index) => index !== body);
  const places = apexes(others[0], others[1]);
  for (let column = 0; column <= 24; column++) {
    for (let row = 0; row <= 12; row++) {
      places.push({ x: bounds.left + ((bounds.right - bounds.left) * column) / 24, y: bounds.top + ((bounds.bottom - bounds.top) * row) / 12 });
    }
  }
  let [best, least] = [bodies[body], Infinity];
  for (const place of places) {
    if (between(place, within(place, bounds)) > 1 || others.some((other) => between(place, other) < room)) continue;
    const reading = read(bodies.map((point, index) => (index === body ? place : point)) as Three);
    // Of two equally good places the nearer one wins.
    const cost = reading.off + clamp(1 - reading.mean / fair) * 2 + between(place, bodies[body]) * 1e-5;
    if (cost < least) [best, least] = [place, cost];
  }
  return best;
}
