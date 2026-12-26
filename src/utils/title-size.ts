import type { CSSProperties } from 'react';
import { stripMarks } from './marked';

/**
 * How large a title can be set. CSS cannot measure words, so their width is
 * estimated here, in em, for the semibold cut with its tight tracking. The
 * estimates are a little wide on purpose.
 *
 * Every size below is relative to the container around the title, which has to
 * be a size container.
 */
function letterWidth(letter: string): number {
  if (/\p{M}/u.test(letter)) return 0;
  if (/\p{Script=Arabic}/u.test(letter)) return 0.53;
  if (/[ijlI.,:'’]/.test(letter)) return 0.26;
  if (/[tfr\-]/.test(letter)) return 0.36;
  if (/[mwMW]/.test(letter)) return 0.86;
  if (/[A-ZÄÖÅ&]/.test(letter)) return 0.66;
  return 0.56;
}

const SPACE = 0.22;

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

/** The size of a type role, but never so large that the longest word runs past the edge. */
export function fitTitle(title: string, role: 'title' | 'display' | 'h2' = 'title'): CSSProperties {
  return { fontSize: `min(var(--type-${role}-size), calc(100cqi / ${longestWord(title).toFixed(2)}))` };
}

/** The largest size, as a part of the width of the container. */
const LARGEST = 17;

/**
 * A title as wide as the page: the opening of a case study. It takes the
 * number of lines that gives the largest letters without pushing everything
 * else off a wide screen, and one line less when that costs little. On a phone
 * only the longest word limits it.
 *
 * `height` is what the title may take, also as a part of that width.
 */
export function fillTitle(title: string, height = 44): CSSProperties {
  const words = wordWidths(title);
  const arabic = /\p{Script=Arabic}/u.test(title);
  // A marked phrase that breaks over two lines: its second stroke must not cover the tails of the first line.
  const strokes = !arabic && (title.match(/==[^=]+==/g) ?? []).some((phrase) => BREAK.test(phrase));
  const leading = arabic ? 1.35 : strokes ? 1.02 : 0.94;
  const sizes = [1, 2, 3, 4].map((lines) => Math.min(100 / widestLine(words, lines), height / (lines * leading), LARGEST));
  const chosen = sizes.findIndex((size) => size >= 0.85 * Math.max(...sizes));
  // Two thirds of the window at most, so what follows shows in a low one as well.
  const low = 66 / ((chosen + 1) * leading);
  const least = arabic ? '3.25rem' : '4.5rem';
  return {
    fontSize: `min(max(${least}, min(${sizes[chosen].toFixed(2)}cqi, ${low.toFixed(1)}svh)), var(--type-title-max), calc(100cqi / ${longestWord(title).toFixed(2)}))`,
    ...(strokes && { lineHeight: leading }),
  };
}
