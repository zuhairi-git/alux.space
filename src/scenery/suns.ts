/**
 * Three suns that pull on each other: the three-body problem itself, worked out step by step.
 * There is no formula for where they go, and nobody can say it far ahead. A faint pull to the
 * middle keeps them in view. From the same start they always take the same course.
 */
const STEP = 1 / 90;
const MASS = [1, 0.82, 1.15];
const TRAIL = 16;

export function createSuns() {
  let at = [-0.9, 0.18, 0.1, 0.85, -0.12, -0.2, 0.05, 0.62, 0.15];
  let speed = [0.1, -0.52, 0.2, -0.16, 0.5, -0.25, 0.42, 0.08, 0.1];
  let clock = 0;
  let marked = 0;
  const trail = new Float32Array(TRAIL * 3 * 4);

  const pull = (from: number[]) => {
    const force = from.map((value) => -0.16 * value);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (i === j) continue;
        const d = [0, 1, 2].map((k) => from[j * 3 + k] - from[i * 3 + k]);
        const near = (d[0] ** 2 + d[1] ** 2 + d[2] ** 2 + 0.05) ** 1.5;
        for (let k = 0; k < 3; k++) force[i * 3 + k] += (0.62 * MASS[j] * d[k]) / near;
      }
    }
    return force;
  };
  const mark = () => {
    trail.copyWithin(4 * 3, 0, (TRAIL - 1) * 3 * 4);
    for (let i = 0; i < 3; i++) trail.set([at[i * 3], at[i * 3 + 1], at[i * 3 + 2], i], i * 4);
  };
  for (let i = 0; i < TRAIL; i++) mark();

  return {
    /** Lets them move until this moment, in seconds. */
    until(time: number) {
      const end = clock + Math.min(time - clock, 90);
      while (clock < end) {
        const force = pull(at);
        const half = speed.map((value, i) => value + force[i] * STEP * 0.5);
        at = at.map((value, i) => value + half[i] * STEP);
        const after = pull(at);
        speed = half.map((value, i) => value + after[i] * STEP * 0.5);
        clock += STEP;
        if (clock - marked > 0.13) {
          marked = clock;
          mark();
        }
      }
      return { at, trail };
    },
  };
}
