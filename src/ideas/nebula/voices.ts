/** How many people said something about each theme, in the order of words.themes. Made up, like the voices. */
export const SIZES = [96, 72, 58, 44, 30] as const;
export const LARGEST = SIZES[0];

/** Who a dot is: its theme, and its place among the voices of that theme. It keeps both for good. */
export type Voice = { theme: number; rank: number; mood: number };

/** The same numbers on every visit, so the drawing never comes out worse than the one that was approved. */
export function dice(seed: number): () => number {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

const roll = dice(7);
export const VOICES: readonly Voice[] = SIZES.flatMap((size, theme) =>
  Array.from({ length: size }, (_, rank) => ({ theme, rank, mood: roll() })),
);
