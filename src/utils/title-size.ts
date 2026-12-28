import type { CSSProperties } from 'react';
import { stripMarks } from './marked';

/**
 * How large a title can be set. CSS cannot measure words, so their width is
 * estimated here, in em, from the widths of the letters of the display face,
 * Hedvig Letters Serif, measured in the browser. The display faces of the
 * other worlds are close to it once their own tracking is counted. Those that
 * are not say how much larger or smaller they can be set: --type-title-fit in
 * the world's own file (Bangers is a fifth narrower).
 *
 * Every size below is relative to the container around the title, which has to
 * be a size container.
 */
const WIDTHS: readonly (readonly [width: number, letters: string])[] = [
  [0.24, ".,:;'’!\u00A0"],
  [0.29, 'ijlí'],
  [0.38, 'ftI-\u20111'],
  [0.43, 'rsJ'],
  [0.52, 'acegzäåàáéèçS23457?$'],
  [0.58, 'kvxyLFZP0689+×−'],
  [0.63, 'bdhnopquöøüóúñEBYRT'],
  [0.73, 'ACGKVXÄÅ&'],
  [0.82, 'wDHNOUQÖØÜæß%'],
  [0.92, 'mM'],
  [1.02, 'W→'],
];
const WIDTH_OF = new Map(WIDTHS.flatMap(([width, letters]) => [...letters].map((letter) => [letter, width] as const)));

/** The letters of a title stand this much closer together (--type-title-track). */
const TRACK = 0.035;
/** Markazi Text, letter by letter as they stand in a word. Tajawal and Estedad are wider: --type-title-fit in tokens.css. */
const ARABIC = 0.43;

function letterWidth(letter: string): number {
  if (/\p{M}/u.test(letter)) return 0;
  if (/\p{Script=Arabic}/u.test(letter)) return ARABIC;
  return (WIDTH_OF.get(letter) ?? (letter === letter.toLowerCase() ? 0.6 : 0.8)) - TRACK;
}

const SPACE = 0.19;

/** Where a title may break: a space that is not a fixed one, or a soft hyphen. */
const BREAK = /[^\S\u00A0]+|\u00AD/;

/** The parts a title may be broken into, with their widths. */
function wordWidths(title: string): number[] {
  return stripMarks(title)
    .split(BREAK)
    .map((word) => [...word].reduce((width, letter) => width + letterWidth(letter), 0));
}

/** How wide the longest word is, in em. */
export function longestWord(title: string): number {
  return Math.max(...wordWidths(title), 1);
}

/** The widest line, in em, when the words are divided over `lines` lines as evenly as they can be. */
function widestLine(words: number[], lines: number): number {
  const whole = words.reduce((sum, word) => sum + word + SPACE, -SPACE);
  if (lines <= 1 || words.length <= 1) return whole;
  return Math.min(
    ...words.slice(0, -1).map((_, cut) => Math.max(widestLine(words.slice(0, cut + 1), 1), widestLine(words.slice(cut + 1), lines - 1))),
  );
}

/** The size at which `em` ems fill `part` hundredths of the container, whatever world it is. */
const filling = (em: number, part = 100) => `calc(${part}cqi / ${em.toFixed(2)} * var(--type-title-fit, 1))`;

/** The size of a type role, but never so large that the longest word runs past the edge. */
export function fitTitle(title: string, role: 'title' | 'display' | 'h2' = 'title'): CSSProperties {
  return { fontSize: `min(var(--type-${role}-size), ${filling(longestWord(title))})` };
}

/** The largest size, as a part of the width of the container. */
const LARGEST = 17;

export interface TitleRoom {
  /** What the title may take in height, as a part of the width of its container. */
  height?: number;
  /** The same as a part of the height of the window, so what follows shows in a low one as well. */
  low?: number;
  /** The smallest size, as a CSS length. Only a word that would not fit goes below it. */
  least?: string;
}

/**
 * A title as wide as the place it stands in: the opening of a case study. It
 * takes the number of lines that gives the largest letters without pushing
 * everything else off a wide screen, and one line less when that costs little.
 * On a phone only the longest word limits it.
 */
export function fillTitle(title: string, room: number | TitleRoom = 44): CSSProperties {
  const words = wordWidths(title);
  const arabic = /\p{Script=Arabic}/u.test(title);
  const { height = 44, low = 66, least = arabic ? '3.25rem' : '4.5rem' } = typeof room === 'number' ? { height: room } : room;
  const leading = arabic ? 1.04 : 0.98;
  const sizes = [1, 2, 3, 4, 5].map((lines) => Math.min(100 / widestLine(words, lines), height / (lines * leading), LARGEST));
  const chosen = sizes.findIndex((size) => size >= 0.85 * Math.max(...sizes));
  const share = low / ((chosen + 1) * leading);
  return {
    fontSize: `min(max(${least}, min(calc(${sizes[chosen].toFixed(2)}cqi * var(--type-title-fit, 1)), ${share.toFixed(1)}svh)), var(--type-title-max), ${filling(longestWord(title))})`,
  };
}
