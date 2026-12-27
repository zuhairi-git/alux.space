/**
 * The thread, as directions instead of points. A line that is described by the direction it has at
 * every step along its length can go from a knot to a row of loops without ever getting a kink, and
 * its length stays the same: thread leaves the knot, none is made or lost.
 *
 * Reading runs from left to right here. The canvas mirrors it for the other way round.
 */
const TURN = Math.PI * 2;
export const STEPS = 640;
/** How much of the thread is on its way from the knot to the line at any time. */
const BEND = 0.17;
/** Where that part begins before anyone pulls: the end already hangs out of the knot. */
const FIRST_BEND = 0.79;
/** Places along the pull that are worked out beforehand, to find the knot that belongs to a place of the hand. */
const PLACES = 200;
/** The least the hand moves from one place to the next, as a part of the mean. */
const LEAST = 0.35;

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
/** From 0 to 1, soft at both ends, also in how it bends. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/**
 * How the knot turns: almost five rounds, each one long, a little uneven, and lying in another
 * direction than the one before. The numbers were chosen by eye from some thousands of knots, for
 * a round shape, open spaces between the crossings and an end that comes out at the side.
 */
const knotAngle = (t: number) => {
  const round = TURN * 4.676 * t;
  return round + 0.484 * Math.sin(2 * (round - TURN * 0.933 * t - 4.218)) + 0.122 * Math.sin(TURN * 3.065 * t + 1.629) + 0.045 * Math.sin(TURN * 7.664 * t + 1.184);
};

/** How a loop turns from its start (0) to its end (1): softly out of the line, straighter up its sides, round over the top. */
const SOFT = 0.11;
const SIDES = 0.7;
const loopAngles = (() => {
  const angles = [0];
  for (let i = 0; i < 1000; i++) {
    const t = (i + 0.5) / 1000;
    angles.push(angles[i] + ease(clamp(Math.min(t, 1 - t) / SOFT)) * (1 + SIDES * Math.cos(2 * TURN * t)));
  }
  return angles.map((angle) => (angle / angles[1000]) * TURN);
})();
const loopAngle = (t: number) => {
  const at = Math.min(999, Math.floor(t * 1000));
  return loopAngles[at] + (loopAngles[at + 1] - loopAngles[at]) * (t * 1000 - at);
};

/** For a loop with a length of 1: its height, its width, and how far the line has moved on after it. */
const LOOP = (() => {
  let [x, y, height, left, right] = [0, 0, 0, 0, 0];
  for (let i = 0; i < 1000; i++) {
    x += Math.cos(loopAngles[i]) / 1000;
    y += Math.sin(loopAngles[i]) / 1000;
    height = Math.max(height, y);
    // The sides, not the line it comes from and goes to.
    if (i === 200) [left, right] = [x, x];
    if (i > 200 && i < 800) [left, right] = [Math.min(left, x), Math.max(right, x)];
  }
  return { advance: x, height, width: right - left };
})();

export type Room = {
  /** Where the thread starts and ends when it is straight. */
  start: number;
  end: number;
  /** The line that is left after the last loop, for the hand. */
  after: number;
  loops: number;
  /** The most a loop may be. */
  loopHeight: number;
};
export type Thread = {
  start: number;
  end: number;
  length: number;
  /** The direction at every step, in the knot and in the line. */
  knot: Float64Array;
  line: Float64Array;
  /** The steps each loop runs from and to. */
  loops: [number, number][];
  loopHeight: number;
  /** Where the hand is at each place of the pull. */
  hand: Float64Array;
  /** The most the knot reaches above the line, at any place of the pull. */
  above: number;
};
/** The thread at one moment. `out` is how far each step has come: 0 in the knot, 1 in the line. */
export type Shape = { x: Float64Array; y: Float64Array; out: Float64Array };

export const newShape = (): Shape => ({ x: new Float64Array(STEPS + 1), y: new Float64Array(STEPS + 1), out: new Float64Array(STEPS + 1) });

const bendAt = (pull: number) => FIRST_BEND - pull * (FIRST_BEND + BEND);

/** Lays the thread for a place of the pull, with its pulled end at 0, 0. `sway` turns what is left of the knot. */
export function lay(thread: Thread, pull: number, sway: number, to: Shape) {
  const { knot, line } = thread;
  const bend = bendAt(pull);
  // The knot is turned so that the thread leaves it in the direction the line has there.
  let [turn, weight] = [0, 0];
  for (let i = 1; i < 40; i++) {
    const t = i / 40;
    const amount = t * t * (1 - t) * (1 - t);
    const at = Math.round(clamp(bend + t * BEND) * STEPS);
    turn += (line[at] - knot[at]) * amount;
    weight += amount;
  }
  turn = turn / weight + sway;
  const step = thread.length / STEPS;
  let [x, y] = [0, 0];
  for (let i = STEPS; i >= 0; i--) {
    const out = ease(clamp((i / STEPS - bend) / BEND));
    const angle = line[i] + (1 - out) * (knot[i] + turn - line[i]);
    if (i < STEPS) {
      x -= Math.cos(angle) * step;
      y += Math.sin(angle) * step;
    }
    to.x[i] = x;
    to.y[i] = y;
    to.out[i] = out;
  }
}

export function makeThread({ start, end, after, loops, loopHeight }: Room): Thread {
  const pitch = (end - start - after) / loops;
  const loop = Math.min(loopHeight / LOOP.height, (pitch * 0.8) / LOOP.width);
  const extra = loop * (1 - LOOP.advance);
  const length = end - start + loops * extra;
  const from = Array.from({ length: loops }, (_, i) => pitch * (i + 0.5) - (loop * LOOP.advance) / 2 + i * extra);
  const knot = new Float64Array(STEPS + 1);
  const line = new Float64Array(STEPS + 1);
  for (let i = 0; i <= STEPS; i++) {
    const t = (i + 0.5) / STEPS;
    knot[i] = knotAngle(t);
    line[i] = from.reduce((sum, begin) => sum + loopAngle(clamp((t * length - begin) / loop)), 0);
  }
  const thread: Thread = {
    start, end, length, knot, line,
    loops: from.map((begin) => [Math.max(0, Math.round((begin / length) * STEPS)), Math.round(((begin + loop) / length) * STEPS)]),
    loopHeight: loop * LOOP.height, hand: new Float64Array(PLACES + 1), above: 0,
  };
  measure(thread);
  return thread;
}

/** Works out where the hand is at each place, so that what is left of the knot stays on its side. */
function measure(thread: Thread) {
  const { hand, start } = thread;
  const shape = newShape();
  const reach = hand.map((_, place) => {
    lay(thread, place / PLACES, 0, shape);
    let side = 0;
    for (let i = 0; i <= STEPS; i++) {
      side = Math.min(side, shape.x[i]);
      thread.above = Math.max(thread.above, -shape.y[i]);
    }
    return start - side;
  });
  // The knot is uneven, so its side moves a little back and forth. The hand must not: it gets the mean of a stretch.
  const wide = PLACES * 0.12;
  for (let place = 0; place <= PLACES; place++) {
    let [sum, weight] = [0, 0];
    for (let by = -wide; by <= wide; by++) {
      const at = place + by;
      const beyond = at < 0 ? 0 : PLACES;
      const value = at >= 0 && at <= PLACES ? reach[at] : 2 * reach[beyond] - reach[2 * beyond - at];
      const amount = 1 + Math.cos((by / (wide + 1)) * Math.PI);
      sum += value * amount;
      weight += amount;
    }
    hand[place] = sum / weight;
  }
  // Nor may it stand still while the knot goes on: every place gets a fair share of the way.
  const way = hand[PLACES] - hand[0];
  const least = (LEAST * way) / PLACES;
  const steps = Array.from({ length: PLACES }, (_, place) => Math.max(0, hand[place + 1] - hand[place] - least));
  const share = (way * (1 - LEAST)) / steps.reduce((sum, step) => sum + step, 0);
  for (let place = 0; place < PLACES; place++) hand[place + 1] = hand[place] + least + steps[place] * share;
}

/** The place of the pull that belongs to a place of the hand. */
export function pullAt({ hand }: Thread, x: number): number {
  if (x >= hand[PLACES]) return 1;
  let [low, high] = [0, PLACES];
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (hand[middle] <= x) low = middle;
    else high = middle;
  }
  return clamp((low + (x - hand[low]) / (hand[high] - hand[low])) / PLACES);
}

/** The middle of a loop, from the pulled end. */
export const middleOf = ({ x }: Shape, [from, to]: [number, number]) => (x[from] + x[to]) / 2;

/** Whether a loop has left the knot: it lies in the line, and nothing of the knot is above its name, which is `wide`. */
export function isFree(shape: Shape, loop: [number, number], wide: number): boolean {
  const { x, out } = shape;
  if (out[loop[0]] <= 0.5) return false;
  const side = middleOf(shape, loop) - wide * 0.3;
  for (let i = 0; i < loop[0]; i += 4) if (out[i] < 0.97 && x[i] >= side) return false;
  return true;
}
