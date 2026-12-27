import type { Rgba } from '@/utils/color-contrast';

/**
 * Colour-vision simulation, twice from one table: as the values of an SVG
 * feColorMatrix, which filters the preview, and as a function, which gives the
 * inspector the same colours to measure.
 *
 * The matrices are the severity 1.0 ones published by Machado, Oliveira and
 * Fernandes (2009). They apply to linear RGB, which is also the space an SVG
 * filter works in unless it is told otherwise.
 */

export type Vision = 'protanopia' | 'deuteranopia';

const MATRICES: Record<Vision, number[][]> = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
};

/** The matrix in the 4 × 5 form feColorMatrix takes, with alpha unchanged. */
export function filterValues(vision: Vision): string {
  return [...MATRICES[vision].map((row) => [...row, 0, 0]), [0, 0, 0, 1, 0]]
    .map((row) => row.join(' '))
    .join(' ');
}

const toLinear = (value: number) => {
  const s = value / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const fromLinear = (value: number) => {
  const l = Math.min(1, Math.max(0, value));
  return Math.round(255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055));
};

/** An opaque colour as someone with this colour vision would see it. */
export function simulate(colour: Rgba, vision: Vision | null): Rgba {
  if (!vision) return colour;
  const linear = [colour.r, colour.g, colour.b].map(toLinear);
  const [r, g, b] = MATRICES[vision].map((row) =>
    fromLinear(row.reduce((sum, weight, index) => sum + weight * linear[index], 0))
  );
  return { r, g, b, a: 1 };
}
