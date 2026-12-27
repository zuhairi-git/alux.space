/**
 * Faces for the typography specimen: which family a stack really asks for,
 * which weights it has, which letters it lacks, and loading it. Read from
 * document.fonts and a canvas. Call from effects only.
 */

import type { Locale } from '@/i18n';
import { canvasFor, splitTopLevel } from './measure-text';

const unquote = (name: string) => name.trim().replace(/^["']|["']$/g, '');

export function familyList(fontFamily: string): string[] {
  return splitTopLevel(fontFamily).map(unquote).filter(Boolean);
}

function facesNamed(name: string): FontFace[] {
  const faces: FontFace[] = [];
  document.fonts?.forEach((face) => {
    if (unquote(face.family) === name) faces.push(face);
  });
  return faces;
}

function rangesOf(face: FontFace): Array<[number, number]> {
  return (face.unicodeRange || 'U+0-10FFFF').split(',').map((part) => {
    const spec = part.trim().replace(/^u\+/i, '');
    if (spec.includes('?')) {
      return [parseInt(spec.replace(/\?/g, '0'), 16), parseInt(spec.replace(/\?/g, 'F'), 16)];
    }
    const [lo, hi] = spec.split('-');
    return [parseInt(lo, 16), parseInt(hi ?? lo, 16)];
  });
}

function covers(faces: FontFace[], text: string): boolean {
  const ranges = faces.flatMap(rangesOf);
  for (const ch of text) {
    if (ch.trim() === '') continue;
    const point = ch.codePointAt(0) ?? 0;
    if (!ranges.some(([lo, hi]) => point >= lo && point <= hi)) return false;
  }
  return true;
}

export interface FamilyInfo {
  name: string;
  /** Weight descriptors of the declared faces: "400", or "200 800" for a variable face. */
  weights: string[];
  loaded: boolean;
}

/** The face the stylesheet asks for: the first family in the stack that declares every letter of the sample. */
export function intendedFamily(fontFamily: string, sample: string): FamilyInfo | null {
  for (const name of familyList(fontFamily)) {
    const faces = facesNamed(name);
    if (!faces.length || !covers(faces, sample)) continue;
    return {
      name,
      weights: Array.from(new Set(faces.map((face) => face.weight))),
      loaded: faces.some((face) => face.status === 'loaded'),
    };
  }
  return null;
}

/** The face drawing the sample right now: the first family with loaded faces for it, or null for a system font. */
export function renderedFamily(fontFamily: string, sample: string): string | null {
  for (const name of familyList(fontFamily)) {
    const faces = facesNamed(name).filter((face) => face.status === 'loaded');
    if (faces.length && covers(faces, sample)) return name;
  }
  return null;
}

function weightRanges(weights: string[]): Array<[number, number]> {
  return weights
    .map((w) => w.split(/\s+/).map(Number))
    .filter((parts) => !parts.some(Number.isNaN))
    .map(([lo, hi]) => [lo, hi ?? lo] as [number, number]);
}

/** The weight the browser picks from the faces it has (CSS Fonts 4, font matching for weight). */
export function matchWeight(weights: string[], desired: number): number | null {
  const ranges = weightRanges(weights);
  if (!ranges.length) return null;
  if (ranges.some(([lo, hi]) => desired >= lo && desired <= hi)) return desired;
  const below = ranges.map(([, hi]) => hi).filter((w) => w < desired).sort((a, b) => b - a);
  const above = ranges.map(([lo]) => lo).filter((w) => w > desired).sort((a, b) => a - b);
  if (desired >= 400 && desired <= 500) {
    const upTo500 = above.filter((w) => w <= 500);
    return upTo500[0] ?? below[0] ?? above[0] ?? null;
  }
  if (desired < 400) return below[0] ?? above[0] ?? null;
  return above[0] ?? below[0] ?? null;
}

export function weightsLabel(weights: string[]): string {
  return weightRanges(weights)
    .sort((a, b) => a[0] - b[0])
    .map(([lo, hi]) => (lo === hi ? `${lo}` : `${lo}–${hi}`))
    .join(', ');
}

/** A note when the face cannot give the weight the role asks for, or null when it can. */
export function weightNote(style: CSSStyleDeclaration, family: FamilyInfo | null): string | null {
  if (!family) return null;
  const desired = Math.round(parseFloat(style.fontWeight));
  const used = matchWeight(family.weights, desired);
  if (used === null || used === desired) return null;
  const synthesis = `${style.getPropertyValue('font-synthesis-weight')} ${style.getPropertyValue('font-synthesis')}`;
  const fake = desired >= 600 && used < 600 && !synthesis.includes('none');
  return `asks for ${desired}; ${family.name} has ${weightsLabel(family.weights)}, so it ${
    fake ? `draws ${used} as a fake bold` : `renders ${used}`
  }`;
}

/** The smallest text allowed, in px and in every language (tokens.css §3). */
export const TEXT_FLOOR = 14;

/** Arabic and Persian share a face, a set of type values and the tests for them. */
export const isArabicScript = (locale: Locale) => locale === 'ar' || locale === 'fa';

export function fontOf(style: CSSStyleDeclaration): string {
  return `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
}

/** Asks the browser to load the faces these elements use, and waits for them. */
export async function loadFontsFor(elements: Element[]): Promise<void> {
  if (!document.fonts?.load) return;
  const jobs = new Map<string, Promise<unknown>>();
  for (const el of elements) {
    const style = getComputedStyle(el);
    const text = (el.textContent || 'Aa').slice(0, 160);
    const key = `${fontOf(style)}|${text}`;
    if (!jobs.has(key)) jobs.set(key, document.fonts.load(fontOf(style), text).catch(() => []));
  }
  await Promise.all(jobs.values());
}

/**
 * The characters a face does not draw. Each is measured twice, with a serif
 * and a monospace fallback behind the face: when the widths differ, the
 * fallback drew it, so the face lacks it.
 */
export async function missingGlyphs(family: string, weight: string, chars: string): Promise<string[]> {
  const face = `${weight} 40px "${family}"`;
  try {
    await document.fonts?.load(face, chars);
  } catch {
    // Measure with whatever is available.
  }
  const ctx = canvasFor(`${face}, serif`);
  if (!ctx) return [];
  const missing: string[] = [];
  for (const ch of Array.from(chars)) {
    if (!ch.trim()) continue;
    ctx.font = `${face}, serif`;
    const withSerif = ctx.measureText(ch).width;
    ctx.font = `${face}, monospace`;
    const withMono = ctx.measureText(ch).width;
    if (Math.abs(withSerif - withMono) > 0.01) missing.push(ch);
  }
  return missing;
}
