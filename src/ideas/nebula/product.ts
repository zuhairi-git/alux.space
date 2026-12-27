/** A dot of the product's screen. The middle is 0,0 and the ring has a radius of 1. */
export type Mark = { x: number; y: number; r: number; part: 'gone' | 'left' | 'three' };

const TURN = Math.PI * 2;
/* The numeral is two bowls, parts of two circles that cut each other at the waist. */
const [UPPER, LOWER, WAIST] = [0.24, 0.295, 0.12];
/** Where a bowl opens, and the middle of the numeral as the eye sees it. */
const [OPEN, SHIFT] = [TURN * 0.425, 0.05];

function numeral(count: number): Mark[] {
  const [upperEnd, lowerStart] = [Math.acos(WAIST / UPPER), -Math.acos(WAIST / LOWER)];
  const [upper, lower] = [UPPER * (upperEnd + OPEN), LOWER * (OPEN - lowerStart)];
  // One dot stands exactly in the waist, so the corner is sharp.
  const waist = Math.round(((count - 1) * upper) / (upper + lower));
  const r = ((upper + lower) / (count - 1)) * 0.44;
  return Array.from({ length: count }, (_, k) => {
    const above = k <= waist;
    const bowl = above ? UPPER : LOWER;
    const angle = above
      ? -OPEN + (k / waist) * (upperEnd + OPEN)
      : lowerStart + ((k - waist) / (count - 1 - waist)) * (OPEN - lowerStart);
    const middle = Math.sqrt(bowl ** 2 - WAIST ** 2) * (above ? -1 : 1);
    return { x: Math.cos(angle) * bowl - SHIFT, y: middle + Math.sin(angle) * bowl - 0.055, r, part: 'three' };
  });
}

/**
 * What gets built: "You are third in line. About ten minutes."
 * The ring is an hour. The part that is still to go is one sixth of it, ten minutes, in small dots.
 */
export function product(ring: number, three: number): Mark[] {
  const step = TURN / ring;
  const left = Math.round(ring / 6);
  const around = Array.from({ length: ring }, (_, k): Mark => {
    const angle = (k + 0.5) * step - TURN / 4;
    const gone = k < ring - left;
    return { x: Math.cos(angle), y: Math.sin(angle), r: step * (gone ? 0.36 : 0.17), part: gone ? 'gone' : 'left' };
  });
  return [...around, ...numeral(three)];
}
