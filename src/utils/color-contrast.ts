/**
 * Colour measurement: colours as the browser computed them, painted over what
 * is behind them, and their WCAG contrast. The typography specimen on /design
 * and the demos in the Axiom and Inclusive Design System studies share it, so
 * they can never disagree about a ratio.
 *
 * The functions that read elements or tokens need a document; call them from
 * effects.
 */

import { splitTopLevel } from './css-values';

export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

const PAPER: Rgba = { r: 255, g: 255, b: 255, a: 1 };

/* ── Colour ──────────────────────────────────────────────── */

/** Parses the forms getComputedStyle returns: rgb(), rgba() and color(srgb …). */
export function parseColor(value: string): Rgba | null {
  const v = value.trim().toLowerCase();
  if (v === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };

  const alpha = (raw: string | undefined) =>
    raw === undefined ? 1 : raw.trim().endsWith('%') ? parseFloat(raw) / 100 : Number(raw.trim());

  const legacy = v.match(/^rgba?\(([^)]*)\)$/);
  if (legacy) {
    const parts = legacy[1].split(/[\s,/]+/).filter(Boolean);
    const [r, g, b] = parts.slice(0, 3).map(Number);
    const a = alpha(parts[3]);
    return [r, g, b, a].some((n) => n === undefined || Number.isNaN(n)) ? null : { r, g, b, a };
  }

  const modern = v.match(/^color\(srgb\s+([^)]*)\)$/);
  if (modern) {
    const [channels, rawAlpha] = modern[1].split('/');
    const [r, g, b] = channels.trim().split(/\s+/).map(Number);
    const a = alpha(rawAlpha);
    return [r, g, b, a].some((n) => n === undefined || Number.isNaN(n))
      ? null
      : { r: r * 255, g: g * 255, b: b * 255, a };
  }

  return paintedColor(v);
}

let pixel: CanvasRenderingContext2D | null = null;

/** Any other colour the browser understands (hex, oklab, oklch), by painting one pixel of it. */
function paintedColor(value: string): Rgba | null {
  if (typeof document === 'undefined' || !CSS.supports('color', value)) return null;
  if (!pixel) {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    pixel = canvas.getContext('2d', { willReadFrequently: true });
  }
  if (!pixel) return null;
  pixel.clearRect(0, 0, 1, 1);
  pixel.fillStyle = value;
  pixel.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = pixel.getImageData(0, 0, 1, 1).data;
  return { r, g, b, a: a / 255 };
}

/** Every colour in a computed value, in order: the stops of a gradient. */
export function colorsIn(value: string): Rgba[] {
  const out: Rgba[] = [];
  for (const match of value.matchAll(/(?:rgba?|color)\([^()]*\)/g)) {
    const colour = parseColor(match[0]);
    if (colour) out.push(colour);
  }
  return out;
}

/** `top` painted over `bottom` (source-over). */
export function over(top: Rgba, bottom: Rgba): Rgba {
  const a = top.a + bottom.a * (1 - top.a);
  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
  const mix = (t: number, b: number) => (t * top.a + b * bottom.a * (1 - top.a)) / a;
  return { r: mix(top.r, bottom.r), g: mix(top.g, bottom.g), b: mix(top.b, bottom.b), a };
}

function channel(value: number) {
  const s = value / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function luminance(c: Rgba) {
  return 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
}

/** WCAG contrast of `text` on `surface`. A translucent text colour is painted onto the surface first. */
export function contrast(text: Rgba, surface: Rgba): number {
  const base = surface.a < 1 ? over(surface, PAPER) : surface;
  const ink = text.a < 1 ? over(text, base) : text;
  const a = luminance(ink);
  const b = luminance(base);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function formatRatio(value: number | null | undefined): string {
  return value == null ? 'n/a' : `${(Math.floor(value * 100) / 100).toFixed(2)}:1`;
}

/** A colour token resolved inside a scope, through a probe element. */
export function tokenColor(scope: Element, token: string): Rgba | null {
  const probe = document.createElement('span');
  probe.hidden = true;
  probe.style.color = `var(${token}, rgba(0, 0, 0, 0))`;
  scope.appendChild(probe);
  const colour = parseColor(getComputedStyle(probe).color);
  probe.remove();
  return colour && colour.a > 0 ? colour : null;
}

/** The solid colour behind an element: its own and its ancestors' background colours, flattened. */
export function backgroundBehind(el: Element | null): Rgba {
  const layers: Rgba[] = [];
  for (let node = el; node; node = node.parentElement) {
    const colour = parseColor(getComputedStyle(node).backgroundColor);
    if (colour && colour.a > 0) {
      layers.push(colour);
      if (colour.a >= 1) break;
    }
  }
  return layers.reduceRight<Rgba>((below, layer) => over(layer, below), PAPER);
}

/**
 * The gradients an element paints, in two kinds: those that lie behind its
 * text, and those that are only a line because one side of them is under 4px
 * (the edge of a field, the line under a link).
 */
export function gradientLayers(style: CSSStyleDeclaration): { fills: string[]; lines: string[] } {
  const image = style.backgroundImage;
  if (!image || image === 'none') return { fills: [], lines: [] };
  const sizes = splitTopLevel(style.backgroundSize);
  // Radial layers are glows; they are reported separately, not averaged in.
  const layers = splitTopLevel(image)
    .map((layer, index) => ({ layer, isLine: /(?:^|\s)[0-3](?:\.\d+)?px/.test(sizes[index % sizes.length] ?? '') }))
    .filter(({ layer }) => /^(repeating-)?linear-gradient/.test(layer));
  return {
    fills: layers.filter(({ isLine }) => !isLine).map(({ layer }) => layer),
    lines: layers.filter(({ isLine }) => isLine).map(({ layer }) => layer),
  };
}

function fills(style: CSSStyleDeclaration) {
  const stops = gradientLayers(style).fills.flatMap(colorsIn);
  const flat = parseColor(style.backgroundColor);
  return { stops, flat: flat && flat.a > 0 ? flat : null };
}

/**
 * The colours a control's label can sit on: each stop of its fill, or of the
 * plate a ::before draws over it (Hextech), painted over what is behind it.
 */
export function surfacesUnder(el: Element): Rgba[] {
  let base = backgroundBehind(el.parentElement);
  const own = fills(getComputedStyle(el));
  if (own.flat) base = over(own.flat, base);

  const before = getComputedStyle(el, '::before');
  const plate = before.content !== 'none' && before.position === 'absolute' ? fills(before) : null;
  if (plate && (plate.stops.length > 0 || plate.flat)) {
    const plateBase = plate.flat ? over(plate.flat, base) : base;
    return plate.stops.length > 0 ? plate.stops.map((stop) => over(stop, plateBase)) : [plateBase];
  }
  return own.stops.length > 0 ? own.stops.map((stop) => over(stop, base)) : [base];
}

/** The lowest and highest contrast of an element's text against the surfaces under it. */
export function labelContrast(el: Element): { min: number; max: number } | null {
  const ink = parseColor(getComputedStyle(el).color);
  if (!ink) return null;
  const ratios = surfacesUnder(el).map((surface) => contrast(ink, surface));
  return ratios.length ? { min: Math.min(...ratios), max: Math.max(...ratios) } : null;
}
