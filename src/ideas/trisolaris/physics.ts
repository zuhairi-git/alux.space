import { clamp, type Bounds, type Point, type Reading, type Three } from './geometry';

export type Product = { x: number; y: number; vx: number; vy: number; /** The way round: 1 or -1. */ turn: number; /** How long it has stayed with each body, 0 to 1. */ stayed: [number, number, number] };
export type Field = {
  bodies: Three;
  reading: Reading;
  /** 0 to 1: how much of the balance has taken hold. */
  calm: number;
  /** The size of the stage, so that it looks the same on every screen. */
  unit: number;
  bounds: Bounds;
};

/** Of the calculation. Fine enough that a close pass stays a smooth curve. */
const TICK = 1 / 240;
const MASS = 0.09;
/** Softens the pull close to a body, so nothing is ever shot away. */
const SOFT = 0.13;
/** How much of its pull a body loses on a product that stays with it, so that no body keeps it for good. */
const TIRES = 0.65;
/** Seconds for one round in balance. */
const ROUND = 6;

const pullOf = (body: Point, at: Point, unit: number) => {
  const [x, y] = [body.x - at.x, body.y - at.y];
  const reach = Math.sqrt(x * x + y * y + (SOFT * unit) ** 2);
  return { x, y, reach };
};

/** How strongly each body pulls at a place, together 1. Squared, so that the strongest one shows. */
export function shares(bodies: Three, at: Point, unit: number): [number, number, number] {
  const pulls = bodies.map((body) => pullOf(body, at, unit).reach ** -4) as [number, number, number];
  const all = pulls[0] + pulls[1] + pulls[2];
  return [pulls[0] / all, pulls[1] / all, pulls[2] / all];
}

const depth = (bodies: Three, at: Point, unit: number) => bodies.reduce((sum, body) => sum - (MASS * unit ** 3) / pullOf(body, at, unit).reach, 0);

function tick(product: Product, field: Field, energy: number, dt: number) {
  const { bodies, reading: { centre, radius }, calm, unit, bounds } = field;
  let [ax, ay] = [0, 0];

  // Out of balance: the plain gravity of the three.
  const wild = 1 - calm;
  if (wild > 0) {
    let height = 0;
    for (let n = 0; n < 3; n++) {
      const { x, y, reach } = pullOf(bodies[n], product, unit);
      const mass = MASS * unit ** 3;
      const pull = (mass * (1 - TIRES * product.stayed[n])) / reach ** 3;
      ax += pull * x;
      ay += pull * y;
      height -= mass / reach;
    }
    // Moving the bodies adds or takes energy. It drifts back to a fixed amount, so the product never escapes or stops.
    const now = (product.vx ** 2 + product.vy ** 2) / 2 + height;
    const drive = clamp((energy - now) / (0.06 * unit * unit), -1.5, 1.5);
    ax = wild * (ax + product.vx * drive);
    ay = wild * (ay + product.vy * drive);
  }

  // In balance: what holds it on the circle, and brings it there.
  if (calm > 0) {
    const [x, y] = [product.x - centre.x, product.y - centre.y];
    const distance = Math.hypot(x, y) || 1;
    const [ox, oy] = [x / distance, y / distance];
    const [tx, ty] = [-oy * product.turn, ox * product.turn];
    const out = product.vx * ox + product.vy * oy;
    const along = product.vx * tx + product.vy * ty;
    const speed = (radius * 2 * Math.PI) / ROUND;
    const hold = calm * (5 * (radius - distance) - 4 * out - along ** 2 / Math.max(distance, radius * 0.4));
    const pace = calm * 2.4 * (speed - along);
    ax += hold * ox + pace * tx;
    ay += hold * oy + pace * ty;
  }

  // The edge of the stage gives way softly.
  ax += 90 * (Math.max(0, bounds.left - product.x) - Math.max(0, product.x - bounds.right));
  ay += 90 * (Math.max(0, bounds.top - product.y) - Math.max(0, product.y - bounds.bottom));

  product.vx += ax * dt;
  product.vy += ay * dt;
  product.x += product.vx * dt;
  product.y += product.vy * dt;
}

/** Moves the product on by some seconds. */
export function advance(product: Product, field: Field, seconds: number) {
  const { bodies, reading, calm, unit } = field;
  const pulls = shares(bodies, product, unit);
  product.stayed = product.stayed.map((stayed, n) => {
    const stays = pulls[n] > 0.6;
    return clamp(stayed + (stays ? seconds / 2.5 : -seconds / 2));
  }) as Product['stayed'];
  // Free of the balance it turns as it likes; that way round is kept when the balance takes hold.
  if (calm < 0.35) {
    const spin = (product.x - reading.centre.x) * product.vy - (product.y - reading.centre.y) * product.vx;
    if (Math.abs(spin) > 0.01 * unit * unit) product.turn = Math.sign(spin);
  }
  // Enough to be thrown from one to the other of the two that are closest, so it is those two that it follows.
  const [a, b] = bodies.filter((_, index) => index !== reading.closest);
  const energy = depth(bodies, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, unit) + 0.1 * unit * unit;
  const ticks = Math.max(1, Math.ceil(seconds / TICK));
  for (let n = 0; n < ticks; n++) tick(product, field, energy, seconds / ticks);
}
