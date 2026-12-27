import { product } from './product';
import { dice, LARGEST, SIZES, VOICES } from './voices';

/** A box in the page that keeps the room for dots, measured from the corner of the canvas. */
export type Slot = { x: number; y: number; width: number; height: number };
export type Slots = { field: Slot; clusters: Slot[]; rows: Slot[]; ring: Slot; queue: Slot };

/** Where a dot belongs. `tint`: 0 before it has a theme, 1 in the colour of its theme. `wait`: seconds before it leaves. */
export type Place = { x: number; y: number; r: number; alpha: number; tint: number; wait: number };

type Direction = 1 | -1;
type Point = { x: number; y: number };
const NARROW = 640;
/** Dots on top of each other in one column of a row. */
const deep = (slots: Slots) => (slots.field.width < NARROW ? 3 : 2);
const fromStart = (slot: Slot, distance: number, direction: Direction) =>
  direction === 1 ? slot.x + distance : slot.x + slot.width - distance;

/** Nobody has an order yet: an uneven crowd, thick in the middle and thin at the edges. */
function noise({ field }: Slots, direction: Direction): Place[] {
  const roll = dice(11);
  const size = Math.max(2.6, Math.min(5, Math.sqrt(field.width * field.height) / 130));
  const [across, down] = [field.width / 2 - 12, field.height / 2 - 12];
  const crowd: Point[] = [];
  while (crowd.length < VOICES.length) {
    let [best, most]: [Point, number] = [{ x: 0, y: 0 }, -1];
    for (let tries = 0; tries < 9; tries++) {
      const [angle, out] = [roll() * Math.PI * 2, Math.sqrt(roll())];
      const point = { x: Math.cos(angle) * out * across, y: Math.sin(angle) * out * down };
      const room = Math.min(...crowd.map((other) => Math.hypot(other.x - point.x, other.y - point.y)), 1e4) / (0.8 + out * out);
      if (room > most) [best, most] = [point, room];
    }
    crowd.push(best);
  }
  let first = 0;
  return SIZES.flatMap((count) => {
    // Inside a theme the dots are numbered along the page, here and in every other layout, so their paths rarely cross.
    const own = crowd.slice(first, (first += count)).sort((a, b) => (a.x - b.x) * direction);
    return own.map(({ x, y }, rank) => ({
      x: field.x + field.width / 2 + x,
      y: field.y + field.height / 2 + y,
      r: size * (0.62 + 0.5 * VOICES[first - count + rank].mood),
      alpha: 1, tint: 0, wait: (rank / count) * 0.45,
    }));
  });
}

/** A round cluster in the pattern of a sunflower: the same space for every dot. */
function sunflower(count: number, column: number, direction: Direction): Point[] {
  const seeds = Array.from({ length: count }, (_, k) => {
    const [out, angle] = [Math.sqrt(k + 0.5), k * Math.PI * (3 - Math.sqrt(5))];
    return { x: Math.cos(angle) * out, y: Math.sin(angle) * out };
  }).sort((a, b) => (a.x - b.x) * direction);
  // Columns of the row that comes next, each from top to bottom: the cluster unrolls into it.
  return Array.from({ length: Math.ceil(count / column) }, (_, k) =>
    seeds.slice(k * column, (k + 1) * column).sort((a, b) => a.y - b.y),
  ).flat();
}

function clusters(slots: Slots, direction: Direction): Place[] {
  return SIZES.flatMap((count, theme) => {
    const slot = slots.clusters[theme];
    const apart = slot.width / 2 / (Math.sqrt(count) + 0.6);
    return sunflower(count, deep(slots), direction).map(({ x, y }) => ({
      x: slot.x + slot.width / 2 + x * apart,
      y: slot.y + slot.height / 2 + y * apart,
      r: apart * 0.6, alpha: 1, tint: 1,
      wait: theme * 0.09 + (Math.hypot(x, y) / Math.sqrt(count)) * 0.35,
    }));
  });
}

function rows(slots: Slots, direction: Direction): Place[] {
  const column = deep(slots);
  const pitch = slots.rows[0].width / Math.ceil(LARGEST / column);
  return VOICES.map(({ theme, rank }) => {
    const slot = slots.rows[theme];
    const along = Math.floor(rank / column);
    return {
      x: fromStart(slot, (along + 0.5) * pitch, direction),
      y: slot.y + slot.height / 2 + ((rank % column) - (column - 1) / 2) * pitch,
      r: pitch * 0.34, alpha: 1, tint: 1,
      wait: theme * 0.09 + ((along * pitch) / slots.rows[0].width) * 0.5,
    };
  });
}

/** The largest theme becomes the product. The others are not forgotten: they stand in line, small, in their order. */
function answer({ ring, queue }: Slots, direction: Direction): Place[] {
  const RING = 60; // the minutes of an hour, and 36 dots are left for the numeral
  const radius = Math.min(ring.width, ring.height) / 2 / 1.04;
  const built = product(RING, LARGEST - RING).map((mark, k): Place => ({
    x: ring.x + ring.width / 2 + mark.x * radius,
    y: ring.y + ring.height / 2 + mark.y * radius,
    r: mark.r * radius, alpha: 1, tint: mark.part === 'left' ? 0 : 1,
    wait: mark.part === 'three' ? 0.6 + ((k - RING) / (LARGEST - RING)) * 0.45 : 0.1 + (k / RING) * 0.75,
  }));

  const waiting = SIZES.slice(1);
  const between = 2;
  let [column, pitch] = [0, 0];
  do {
    column++;
    const columns = waiting.reduce((sum, count) => sum + Math.ceil(count / column) + between, -between);
    pitch = queue.width / columns;
  } while (pitch < 5);
  pitch = Math.min(pitch, 10);
  let start = 0;
  const line = waiting.flatMap((count) => {
    const first = start;
    start += Math.ceil(count / column) + between;
    return Array.from({ length: count }, (_, rank): Place => ({
      x: fromStart(queue, (first + Math.floor(rank / column) + 0.5) * pitch, direction),
      y: queue.y + queue.height / 2 + ((rank % column) - (column - 1) / 2) * pitch,
      r: pitch * 0.29, alpha: 0.7, tint: 1, wait: (first * pitch) / queue.width * 0.4,
    }));
  });
  return [...built, ...line];
}

/** One layout for each question, in the order of words.questions. */
export const LAYOUTS = [noise, clusters, rows, answer] as const;
