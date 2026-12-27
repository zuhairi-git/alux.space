import { clamp, makeThread, type Thread } from './thread';

export type Sizes = {
  width: number; height: number;
  /** How wide each step's name is, how high one is, and how high the closing sentence is. */
  names: number[]; nameHeight: number; doneHeight: number;
};
export type Layout = Sizes & {
  thread: Thread;
  /** The height of the line, of the first row of names, and of the closing sentence. */
  base: number; namesTop: number; doneTop: number;
  /** The names stand in more rows when one is too narrow for them. */
  rows: 1 | 2 | 3;
  weight: number; gap: number;
};

/** Half of the round handle: what it needs to be pressed, on any screen. */
export const HANDLE = 24;

/** Fits the thread, the names below it and the closing sentence into the stage. */
export function makeLayout(sizes: Sizes): Layout {
  const { width, height, names, nameHeight, doneHeight } = sizes;
  const small = width < 640;
  const start = small ? 22 : 40;
  // Room for the ring around the handle when it has the focus.
  const end = width - HANDLE - 6;
  const after = small ? 38 : 90;
  const pitch = (end - start - after) / names.length;
  const fits = (rows: number) => names.every((name, i) => i < rows || (name + names[i - rows]) / 2 + 12 <= pitch * rows);
  const rows = fits(1) ? 1 : fits(2) ? 2 : 3;
  const under = HANDLE + 14 + rows * nameHeight + (small ? 16 : 28) + doneHeight;

  // The knot has as much thread as the loops, so a stage that is not high enough gets smaller loops.
  let loopHeight = clamp(height * 0.34, 40, 170);
  let thread = makeThread({ start, end, after, loops: names.length, loopHeight });
  for (let tries = 0; tries < 6 && thread.above + 8 > height - under; tries++) {
    loopHeight = thread.loopHeight * 0.85;
    thread = makeThread({ start, end, after, loops: names.length, loopHeight });
  }
  const spare = height - under - thread.above - 8;
  const base = Math.max(thread.above + 8 + spare * 0.45, thread.loopHeight + 8);
  const namesTop = base + HANDLE + 14;
  return {
    ...sizes, thread, base, namesTop, rows, weight: small ? 3.5 : 5, gap: small ? 3 : 4.5,
    doneTop: namesTop + rows * nameHeight + (small ? 16 : 28),
  };
}
