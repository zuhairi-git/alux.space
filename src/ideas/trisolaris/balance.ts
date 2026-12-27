import type { Frame } from '../types';
import { apexes, balanceOf, bestPlace, between, clamp, clearPlace, moveInside, read, SIDES, smooth, within, type Bounds, type Point, type Reading, type Three } from './geometry';
import { drawCompass, drawCourse, drawSides } from './instrument';
import { advance, shares, type Field, type Product } from './physics';
import { drawTrail, MEMORY, type Mark } from './trail';

/** In the order of the three colours of this world. */
export const NAMES = ['people', 'business', 'technology'] as const;
/** What the words say: in balance, or which two pull together. */
export type State = 'balanced' | readonly [number, number];

/** Where the three start, as parts of the room they have. People and business stand close, technology far off. */
const START = [{ x: -0.72, y: -0.5 }, { x: 0.12, y: -0.9 }, { x: 0.78, y: 0.85 }];
/** Seconds that a new state has to last before it is said. */
const SURE = 0.5;
const DOT = 7;

/** Everything on the stage that is not React: where the bodies are, how the product moves, and the picture of it. */
export function createBalance(direction: 1 | -1) {
  const goals = START.map(() => ({ x: 0, y: 0 })) as Three;
  const bodies = START.map(() => ({ x: 0, y: 0 })) as Three;
  const product: Product = { x: 0, y: 0, vx: 0, vy: 0, turn: direction, stayed: [0, 0, 0] };
  let marks: Mark[] = [];
  let [width, height, unit, now, calm, course, nameAlpha] = [0, 0, 0, 0, 0, 0, 0];
  let [body, nameWidth, nameHeight, fair] = [24, 90, 24, 150];
  let held: number | null = null;
  let [aimed, helped, help]: [number | null, number, number] = [null, 0, 0];
  let wasBalanced = false;
  let heard: State = SIDES[2];
  let since = 0;

  const bounds = (): Bounds => {
    const [side, edge] = [Math.max(nameWidth / 2, body) + 2, body + nameHeight + 8];
    return { left: side, right: width - side, top: edge, bottom: height - edge };
  };
  /** The least distance between two bodies, so that neither covers the other or its name. */
  const room = () => Math.max(nameWidth + 6, body * 2 + nameHeight + 14);
  const othersOf = (n: number) => goals.filter((_, index) => index !== n);
  const isBalanced = (reading: Reading) => balanceOf(reading, fair) > 0.9;

  /** A new size keeps the arrangement: everything grows round the middle. */
  const fit = (toWidth: number, toHeight: number) => {
    const size = Math.min(toHeight, toWidth * 0.72);
    const [fromX, fromY, first, scale] = [width / 2, height / 2, !unit, unit ? size / unit : 1];
    [width, height, unit] = [toWidth, toHeight, size];
    const box = bounds();
    const place = ({ x, y }: Point) => ({ x: width / 2 + (x - fromX) * scale, y: height / 2 + (y - fromY) * scale });
    if (first) {
      const [halfHeight, middle] = [(box.bottom - box.top) / 2, (box.top + box.bottom) / 2];
      const halfWidth = Math.min((box.right - box.left) / 2, halfHeight * 1.7);
      START.forEach(({ x, y }, n) => Object.assign(goals[n], { x: width / 2 + x * direction * halfWidth, y: middle + y * halfHeight }));
      const { centre } = read(goals);
      Object.assign(product, { x: centre.x, y: centre.y, vx: -0.12 * unit * direction, vy: 0.1 * unit });
    } else {
      goals.forEach((goal) => Object.assign(goal, place(goal)));
      Object.assign(product, place(product), { vx: product.vx * scale, vy: product.vy * scale });
      marks = marks.map((mark) => ({ ...mark, ...place(mark) }));
    }
    // All three on the stage first, so that each is moved clear of where the others really stand.
    goals.forEach((goal) => Object.assign(goal, within(goal, box)));
    goals.forEach((goal, n) => Object.assign(goal, clearPlace(goal, othersOf(n), room(), box) ?? bestPlace(n, goals, fair, room(), box)));
    goals.forEach((goal, n) => Object.assign(bodies[n], goal));
  };

  const fieldNow = (reading: Reading): Field => {
    const edge = DOT + 26;
    return { bodies, reading, calm, unit, bounds: { left: edge, right: width - edge, top: edge, bottom: height - edge } };
  };
  const mark = (at: number): Mark => ({ x: product.x, y: product.y, pulls: shares(bodies, product, unit), calm, at });

  /** How clear a place is for the name of the product: 0 to 1. */
  const clearAt = ({ x, y }: Point, half: number) => {
    const edge = Math.min(x - half, width - x - half, y - 30);
    const gap = Math.min(...bodies.map((other) => between(other, { x, y: y - 14 }))) - body - nameHeight - half * 0.7;
    return smooth(Math.min(edge, gap) / 18);
  };

  /** Without motion: the whole path of this arrangement at once, always from the same start. */
  const figure = (reading: Reading, half: number) => {
    const { centre, radius } = reading;
    calm = balanceOf(reading, fair);
    if (isBalanced(reading)) calm = 1;
    const pace = (radius * 2 * Math.PI) / 6;
    Object.assign(product, { x: centre.x + radius * 0.87, y: centre.y - radius * 0.5, vx: 0.5 * pace * direction, vy: 0.87 * pace * direction, turn: direction, stayed: [0, 0, 0] });
    now = MEMORY;
    marks = [mark(0)];
    for (let at = 1 / 60; at <= MEMORY; at += 1 / 60) {
      advance(product, fieldNow(reading), 1 / 60);
      marks.push(mark(at));
    }
    // It ends where there is room for its name.
    let end = marks.length - 1;
    while (end > marks.length / 2 && clearAt(marks[end], half) < 1) end--;
    if (calm < 1 && end > marks.length / 2) {
      marks.length = end + 1;
      now = marks[end].at;
      Object.assign(product, { x: marks[end].x, y: marks[end].y });
    }
  };

  const balance = {
    bodies: bodies as Readonly<Three>,
    /** 1 when the name of a body stands under it, -1 above. */
    nameSides: [-1, -1, 1] as [number, number, number],
    state: heard as State,

    measure(half: number, widest: number, tall: number) {
      [body, nameWidth, nameHeight] = [half, widest, tall];
      if (unit) fit(width, height);
    },
    hold(n: number) {
      held = n;
      wasBalanced = isBalanced(read(goals));
    },
    moveTo(point: Point) {
      if (held !== null) Object.assign(goals[held], clearPlace(point, othersOf(held), room(), bounds()));
    },
    moveBy(x: number, y: number) {
      if (held !== null) balance.moveTo({ x: goals[held].x + x, y: goals[held].y + y });
    },
    /**
     * Lets go. Close to the balance the body goes the rest of the way by itself. With `keys` it does not when it
     * was in balance before: small steps would never get it out.
     */
    release(keys: boolean) {
      if (held === null) return;
      const stays = keys && wasBalanced;
      const [a, b] = othersOf(held);
      const [from, side] = [goals[held], between(a, b)];
      const [spot] = apexes(a, b).sort((one, two) => between(one, from) - between(two, from));
      if (!stays && side >= fair * 0.95 && between(spot, from) < Math.max(30, side * 0.26)) {
        Object.assign(from, spot);
        // Close to an edge all three move over a little, so that the triangle stays exact.
        moveInside(goals, bounds());
      }
      held = null;
    },
    /** Shows where one body would balance the others, for who moves it with the keyboard. */
    point(n: number | null) {
      aimed = n;
    },
    settle(n: number) {
      Object.assign(goals[n], bestPlace(n, goals, fair, room(), bounds()));
    },

    draw({ ctx, width: toWidth, height: toHeight, step, still, colours }: Frame, name: string, face: string): boolean {
      ctx.font = `500 14px ${face}`;
      const half = ctx.measureText(name).width / 2;
      if (toWidth !== width || toHeight !== height) fit(toWidth, toHeight);
      // In balance the name stands inside the orbit, so that sets the smallest one.
      fair = Math.max(unit * 0.42, (half * 2 + 20) * Math.sqrt(3));

      bodies.forEach((point, n) => {
        const goal = goals[n];
        const part = still ? 1 : 1 - Math.exp(-step * (n === held ? 45 : 7));
        point.x += (goal.x - point.x) * part;
        point.y += (goal.y - point.y) * part;
      });
      const reading = read(bodies);
      const helping = held ?? aimed;
      if (helping !== null) helped = helping;
      const toHelp = helping === null ? 0 : 1;
      help = still ? toHelp : help + (toHelp - help) * (1 - Math.exp(-step * 9));

      if (still) {
        if (held === null) figure(reading, half);
      } else {
        const wanted = balanceOf(reading, fair);
        // It loses its hold faster than it finds it.
        calm += (wanted - calm) * (1 - Math.exp(-step * (wanted > calm ? 2.2 : 5)));
        if (wanted === 1 && calm > 0.995) calm = 1;
        now += step;
        advance(product, fieldNow(reading), step);
        marks.push(mark(now));
        while (marks.length && now - marks[0].at > MEMORY) marks.shift();
      }
      const settled = calm > 0.9;
      const toCourse = still ? 1 : clamp(course + step / 1.6);
      course = settled ? toCourse : Math.max(0, still ? 0 : course - step * 3);

      // Said only when it has lasted, so nobody hears every stop on the way.
      const said = settled ? 'balanced' : SIDES[reading.closest];
      if (said !== heard) [heard, since] = [said, 0];
      since += step;
      if (still ? held === null : since > SURE) balance.state = heard;

      bodies.forEach((point, n) => {
        const away = point.y - reading.centre.y;
        if (Math.abs(away) > 10) balance.nameSides[n] = Math.sign(away);
      });

      drawSides(ctx, bodies, reading, body, unit, colours);
      drawCompass(ctx, bodies, helped, help * (1 - course), fair, bounds(), colours);
      // Without motion there is no path while a body is on its way: it would be another one at every step.
      if (still && held !== null) return false;
      drawCourse(ctx, reading, product, product.turn, smooth(course), colours);
      drawTrail(ctx, marks, now, colours, 3.5);

      ctx.fillStyle = colours.ink;
      ctx.beginPath();
      ctx.arc(product.x, product.y, DOT, 0, Math.PI * 2);
      ctx.fill();
      // The name goes along where there is room, and rests in the middle of the orbit.
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // An edge in the colour of the wall, so that no line runs through the letters.
      [ctx.strokeStyle, ctx.lineWidth, ctx.lineJoin] = [colours.paper, 5, 'round'];
      // Once there it stays until the room is really gone, so that it does not flicker.
      const clear = calm < 0.3 && clearAt(product, half) > (nameAlpha > 0.5 ? 0.05 : 0.9) ? 1 : 0;
      nameAlpha = still ? clear : nameAlpha + (clear - nameAlpha) * (1 - Math.exp(-step * 10));
      for (const [alpha, x, y] of [[nameAlpha, product.x, product.y - DOT - 13], [smooth(course * 2.5), reading.centre.x, reading.centre.y]]) {
        if (alpha < 0.01) continue;
        ctx.globalAlpha = alpha;
        ctx.strokeText(name, x, y);
        ctx.fillText(name, x, y);
      }
      ctx.globalAlpha = 1;
      return !still;
    },
  };
  return balance;
}
