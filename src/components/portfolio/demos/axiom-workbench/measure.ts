import {
  backgroundBehind,
  colorsIn,
  contrast,
  gradientLayers,
  over,
  parseColor,
  surfacesUnder,
  tokenColor,
  type Rgba,
} from '@/utils/color-contrast';
import { PARTS, visionOf, type ComponentId, type ConditionId, type PartId, type PartSpec } from './model';
import { simulate, type Vision } from './vision';

/**
 * Reads the rendered preview. The colour maths is the one the /design page
 * uses (src/utils/color-contrast.ts); this file only finds what to give it.
 * Everything here needs a document, so call it from effects.
 */

/** WCAG 2.2, 2.5.8 Target Size (Minimum), in CSS pixels. */
export const MIN_TARGET = 24;

export interface TokenUse {
  name: string;
  /** Strength it is used at, in percent; 100 is the token as it is. */
  share: number;
}

/** One colour an element can sit on: as written, what is under it, and the two together. */
export interface Surface {
  raw: Rgba;
  behind: Rgba;
  flat: Rgba;
}

export interface PartReading {
  id: PartId;
  kind: PartSpec['kind'];
  large: boolean;
  required: number;
  ratio: number;
  pass: boolean;
  /** The pair with the lowest ratio, as painted, and as seen under the condition. */
  ink: Rgba;
  surface: Rgba;
  seenInk: Rgba;
  seenSurface: Rgba;
  /** The colour before opacity, the opacity, and every surface it can sit on. */
  source: { colour: Rgba; opacity: number; surfaces: Surface[] };
  /** The fill of a primary button, when a token sets it: that token, and its gradient if it is one. */
  fill: { token: string; gradient: string | null } | null;
  inkToken: TokenUse | null;
  surfaceToken: TokenUse | null;
  fontSize: number;
  fontWeight: number;
  target: { width: number; height: number; pass: boolean } | null;
}

export interface Reading {
  /** Which preview this belongs to; a reading of the one before is not shown. */
  key: string;
  parts: PartReading[];
  direction: 'ltr' | 'rtl';
  content: number;
  box: number;
  /** Pieces of text that do not fit in their box. */
  clipped: number;
}

/** Contrast of a text colour at some opacity over a surface, under a kind of colour vision. */
export function seenContrast(ink: Rgba, opacity: number, surface: Rgba, vision: Vision | null) {
  const painted = over({ ...ink, a: ink.a * opacity }, surface);
  return contrast(simulate(painted, vision), simulate(surface, vision));
}

const GRADIENT_COLOUR = /(?:rgba?|color|oklab|oklch)\([^()]*\)/g;

/** The nearest element that paints something behind this one, itself included. */
function painter(el: Element, stage: Element): Element {
  for (let node: Element | null = el; node && node !== stage; node = node.parentElement) {
    const style = getComputedStyle(node);
    const flat = parseColor(style.backgroundColor);
    const plate = getComputedStyle(node, '::before');
    if (
      (flat && flat.a > 0) ||
      gradientLayers(style).fills.length > 0 ||
      (plate.content !== 'none' && plate.position === 'absolute' && plate.backgroundImage.includes('linear-gradient'))
    ) {
      return node;
    }
  }
  return stage;
}

function surfacesOf(node: Element): { surfaces: Surface[]; gradient: string | null } {
  const style = getComputedStyle(node);
  const image = gradientLayers(style).fills.join(', ');
  const behind = backgroundBehind(node.parentElement);
  const stops = [...image.matchAll(GRADIENT_COLOUR)]
    .map((match) => parseColor(match[0]))
    .filter((c): c is Rgba => c !== null);
  // The shared helper reads rgb() and color() stops. A tint made by Tailwind
  // is computed in oklab, so its stops are painted here.
  if (/okl(ab|ch)\(/.test(image)) {
    return { surfaces: stops.map((raw) => ({ raw, behind, flat: over(raw, behind) })), gradient: null };
  }
  const flats = surfacesUnder(node);
  const own = parseColor(style.backgroundColor);
  const raws = flats.length === stops.length ? stops : own && own.a > 0 && flats.length === 1 ? [own] : flats;
  return {
    surfaces: flats.map((flat, index) => ({ raw: raws[index], behind, flat })),
    gradient: stops.length > 0 && stops.length === flats.length ? image : null,
  };
}

function opacityOf(el: Element, stage: Element) {
  let opacity = 1;
  for (let node: Element | null = el; node && node !== stage; node = node.parentElement) {
    opacity *= Number(getComputedStyle(node).opacity);
  }
  return opacity;
}

const near = (a: number, b: number) => Math.abs(a - b) < 1.5;

/** The colour of a field's edge: its border or, where a field is a line, that line. */
function edgeColour(style: CSSStyleDeclaration): Rgba | null {
  if (parseFloat(style.borderBottomWidth) > 0) return parseColor(style.borderBottomColor);
  // The last line is the one that is always there. The one before it runs in with the focus.
  const line = gradientLayers(style).lines.at(-1);
  return line ? (colorsIn(line)[0] ?? null) : null;
}

/** What an element is painted with, as one string to compare. */
const paintOf = (el: Element) => {
  const { color, backgroundColor, backgroundImage, borderBottomColor } = getComputedStyle(el);
  return [color, backgroundColor, backgroundImage, borderBottomColor, getComputedStyle(el, '::before').backgroundImage].join();
};

/**
 * Whether an element really reads a token: give the token another value for a
 * moment and look. A button reads its fill through --btn-primary-gradient,
 * which took its value from --btn-primary-bg at the root and does not follow a
 * change made here, so the two are changed together.
 */
function reads(el: Element, token: string, stage: HTMLElement) {
  const before = paintOf(el);
  const names = token === '--btn-primary-bg' ? [token, '--btn-primary-gradient'] : [token];
  const own = names.map((name) => stage.style.getPropertyValue(name));
  names.forEach((name) => stage.style.setProperty(name, 'rgb(1 2 3)'));
  const changed = paintOf(el) !== before;
  names.forEach((name, index) => {
    if (own[index]) stage.style.setProperty(name, own[index]);
    else stage.style.removeProperty(name);
  });
  return changed;
}

/**
 * The token a colour comes from. Two tokens can share a value, so a match by
 * value only counts when the element follows the token.
 */
function findToken(
  el: Element,
  stage: HTMLElement,
  colour: Rgba,
  opacity: number,
  candidates: string[]
): TokenUse | null {
  for (const name of candidates) {
    const value = tokenColor(stage, name);
    if (!value || !near(value.r, colour.r) || !near(value.g, colour.g) || !near(value.b, colour.b)) continue;
    // The stage paints --background itself, so there is nothing to try out.
    if (el === stage || reads(el, name, stage)) {
      return { name, share: Math.round((colour.a / value.a) * opacity * 100) };
    }
  }
  return null;
}

function readPart(spec: PartSpec, stage: HTMLElement, vision: Vision | null): PartReading | null {
  const el = stage.querySelector<HTMLElement>(spec.selector);
  if (!el) return null;
  const style = getComputedStyle(el);
  const border = spec.id === 'border';
  // A border is seen against what is around the field, not what is in it.
  const behind = painter(border ? (el.parentElement ?? stage) : el, stage);
  const { surfaces, gradient } = surfacesOf(behind);
  const colour = border ? edgeColour(style) : parseColor(style.color);
  if (!colour || surfaces.length === 0) return null;

  const opacity = opacityOf(el, stage);
  const ratios = surfaces.map(({ flat }) => seenContrast(colour, opacity, flat, vision));
  const ratio = Math.min(...ratios);
  const worst = ratios.indexOf(ratio);
  const { raw, flat: surface } = surfaces[worst];
  const ink = over({ ...colour, a: colour.a * opacity }, surface);

  const fontSize = parseFloat(style.fontSize);
  const fontWeight = Number(style.fontWeight);
  // WCAG calls text large from 24 px, or from 18.66 px when it is bold.
  const large = spec.kind === 'text' && (fontSize >= 24 || (fontSize >= 18.66 && fontWeight >= 700));
  const required = spec.kind === 'ui' || large ? 3 : 4.5;
  const { width, height } = el.getBoundingClientRect();

  const surfaceToken: TokenUse | null =
    spec.fill && gradient
      ? { name: '--btn-primary-gradient', share: 100 }
      : findToken(behind, stage, raw, 1, spec.surface);
  const fill = spec.fill && surfaceToken?.name.startsWith('--btn-primary') ? { token: surfaceToken.name, gradient } : null;

  return {
    id: spec.id,
    kind: spec.kind,
    large,
    required,
    ratio,
    pass: ratio >= required,
    ink,
    surface,
    seenInk: simulate(ink, vision),
    seenSurface: simulate(surface, vision),
    source: { colour, opacity, surfaces },
    fill,
    inkToken: findToken(el, stage, colour, opacity, spec.ink),
    surfaceToken,
    fontSize,
    fontWeight,
    target: spec.target ? { width, height, pass: width >= MIN_TARGET && height >= MIN_TARGET } : null,
  };
}

interface Edges {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

const holds = (box: Edges, text: Edges) =>
  text.left >= box.left - 1 && text.right <= box.right + 1 && text.top >= box.top - 1 && text.bottom <= box.bottom + 1;

let pen: CanvasRenderingContext2D | null = null;

/**
 * Where the letters of a line are. The box of a line also has the space its
 * font keeps for marks above and below, which is half as much again in Arabic,
 * so the height of the letters comes from the font's own measurements.
 */
function lettersIn(line: DOMRect, text: string, style: CSSStyleDeclaration): Edges {
  pen ??= document.createElement('canvas').getContext('2d');
  if (!pen) return line;
  pen.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const letters = pen.measureText(text);
  const baseline = line.top + letters.fontBoundingBoxAscent;
  return {
    left: line.left,
    right: line.right,
    top: baseline - letters.actualBoundingBoxAscent,
    bottom: baseline + letters.actualBoundingBoxDescent,
  };
}

/** Pieces of text that stick out of a button, or out of a box that hides what does not fit. */
function countClipped(stage: Element) {
  let clipped = 0;
  const texts = document.createTreeWalker(stage, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  while (texts.nextNode()) {
    const { textContent: text, parentElement: parent } = texts.currentNode;
    if (!text?.trim() || !parent) continue;
    range.selectNodeContents(texts.currentNode);
    const lines = [...range.getClientRects()].map((line) => lettersIn(line, text, getComputedStyle(parent)));
    for (let node: Element | null = parent; node && node !== stage; node = node.parentElement) {
      if (node.tagName !== 'BUTTON' && getComputedStyle(node).overflow === 'visible') continue;
      const box = node.getBoundingClientRect();
      if (lines.some((line) => !holds(box, line))) {
        clipped += 1;
        break;
      }
    }
  }
  // What is typed in a field is not a text node; the field knows its width.
  const fields = [...stage.querySelectorAll('input')].filter((field) => field.scrollWidth > field.clientWidth + 1);
  return clipped + fields.length;
}

export function measure(stage: HTMLElement, component: ComponentId, condition: ConditionId): Reading {
  const vision = visionOf(condition);
  return {
    key: `${component}/${condition}`,
    parts: PARTS[component]
      .map((spec) => readPart(spec, stage, vision))
      .filter((part): part is PartReading => part !== null),
    direction: getComputedStyle(stage).direction === 'rtl' ? 'rtl' : 'ltr',
    content: stage.scrollWidth,
    box: stage.clientWidth,
    clipped: countClipped(stage),
  };
}
