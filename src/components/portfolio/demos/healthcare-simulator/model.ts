/**
 * The arithmetic of the backlog simulator, kept apart from its interface.
 *
 * Everything is counted in whole numbers: a share is a whole percent and a
 * score runs from 0 to 100, so share × score is a whole number of hundredths
 * of a point. The figures on screen therefore add up exactly.
 */

export const CRITERIA = ['safety', 'ux', 'debt', 'arr'] as const;
export type Criterion = (typeof CRITERIA)[number];
export type Weights = Record<Criterion, number>;

/** The range every weight moves in. It never reaches zero, so every criterion always counts. */
export const WEIGHT = { min: 5, max: 70, step: 5 } as const;

/** Items above this place are committed to the quarter; the rest wait. */
export const COMMITTED = 3;

export const ITEM_IDS = ['triage', 'audit', 'intake', 'sync', 'branding'] as const;
export type ItemId = (typeof ITEM_IDS)[number];

/** Illustrative scores, set by hand. `effort` is in sprints. */
const ITEMS: { id: ItemId; effort: 2 | 3; scores: Weights }[] = [
  { id: 'audit', effort: 2, scores: { safety: 98, ux: 62, debt: 75, arr: 70 } },
  { id: 'triage', effort: 2, scores: { safety: 88, ux: 96, debt: 60, arr: 78 } },
  { id: 'sync', effort: 3, scores: { safety: 85, ux: 55, debt: 98, arr: 52 } },
  { id: 'branding', effort: 2, scores: { safety: 30, ux: 68, debt: 42, arr: 95 } },
  { id: 'intake', effort: 3, scores: { safety: 76, ux: 91, debt: 58, arr: 88 } },
];

export const PRESET_IDS = ['balanced', 'compliance', 'growth', 'stability'] as const;
export type PresetId = (typeof PRESET_IDS)[number];

export const PRESETS: Record<PresetId, Weights> = {
  balanced: { safety: 35, ux: 25, debt: 20, arr: 20 },
  compliance: { safety: 55, ux: 20, debt: 15, arr: 10 },
  growth: { safety: 20, ux: 25, debt: 10, arr: 45 },
  stability: { safety: 30, ux: 15, debt: 45, arr: 10 },
};

/** Where a visitor's own mix starts: every criterion counts the same. */
export const EQUAL_WEIGHTS: Weights = { safety: 35, ux: 35, debt: 35, arr: 35 };

/** The preset these weights belong to, or undefined for a mix of the visitor's own. */
export function presetOf(weights: Weights): PresetId | undefined {
  return PRESET_IDS.find((id) => CRITERIA.every((key) => PRESETS[id][key] === weights[key]));
}

/**
 * Rounds the parts of a total to whole numbers that still add up to it
 * (largest remainder: what rounding down leaves over goes to the parts that
 * lost the most).
 */
export function apportion(parts: number[], total: number): number[] {
  const sum = parts.reduce((acc, part) => acc + part, 0);
  if (sum <= 0) return parts.map(() => 0);
  const exact = parts.map((part) => (part / sum) * total);
  const whole = exact.map(Math.floor);
  const left = total - whole.reduce((acc, part) => acc + part, 0);
  const byLoss = exact
    .map((value, index) => ({ index, loss: value - whole[index] }))
    .sort((a, b) => b.loss - a.loss || a.index - b.index);
  for (const { index } of byLoss.slice(0, left)) whole[index] += 1;
  return whole;
}

const toRecord = (values: number[]): Weights =>
  Object.fromEntries(CRITERIA.map((key, index) => [key, values[index]])) as Weights;

/** Each weight as a whole percent. The four always total 100. */
export function sharesOf(weights: Weights): Weights {
  return toRecord(apportion(CRITERIA.map((key) => weights[key]), 100));
}

export interface RankedItem {
  id: ItemId;
  effort: 2 | 3;
  /** Points out of 100, in tenths. */
  score: number;
  /** The points each criterion adds, in tenths. They total `score`. */
  points: Weights;
  /** Places gained (positive) or lost (negative) against the default order. */
  moved: number;
  /** Where the item gains most and loses most against the average item, in tenths of a point. */
  gain: { criterion: Criterion; gap: number };
  loss: { criterion: Criterion; gap: number };
}

/** Item ids from the highest score to the lowest. A tie keeps the order of the list. */
function order(shares: Weights): ItemId[] {
  const total = (scores: Weights) => CRITERIA.reduce((sum, key) => sum + shares[key] * scores[key], 0);
  return [...ITEMS].sort((a, b) => total(b.scores) - total(a.scores)).map((item) => item.id);
}

const DEFAULT_ORDER = order(sharesOf(PRESETS.balanced));

export function rank(shares: Weights): RankedItem[] {
  const average = toRecord(
    CRITERIA.map((key) => ITEMS.reduce((sum, item) => sum + item.scores[key], 0) / ITEMS.length)
  );

  return order(shares).map((id, index) => {
    const item = ITEMS.find((entry) => entry.id === id)!;
    const hundredths = CRITERIA.map((key) => shares[key] * item.scores[key]);
    const score = Math.round(hundredths.reduce((sum, value) => sum + value, 0) / 10);
    const gaps = CRITERIA.map((criterion) => ({
      criterion,
      gap: (shares[criterion] * (item.scores[criterion] - average[criterion])) / 10,
    })).sort((a, b) => b.gap - a.gap);

    return {
      id,
      effort: item.effort,
      score,
      points: toRecord(apportion(hundredths, score)),
      moved: DEFAULT_ORDER.indexOf(id) - index,
      gain: gaps[0],
      loss: gaps[gaps.length - 1],
    };
  });
}
