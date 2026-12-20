#!/usr/bin/env node
/**
 * Builds the alux.space Figma plugin (tools/figma/plugin/code.js) from the
 * live design tokens in src/design-system/tokens.css.
 *
 *   node tools/figma/build.mjs
 *
 * Resolves every custom property per theme the way the browser would: all
 * top-level `:root` blocks (later wins), then `.theme-light`, `.theme-dark` or
 * `.theme-colorful` on top. `var()`, `color-mix()` and rgba are flattened to
 * concrete RGBA, and the result is prepended to plugin-src.js as `const TOKENS`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const css = readFileSync(join(root, "src", "design-system", "tokens.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/** Top-level rules only (nested @media / @supports bodies are skipped). */
function topLevelRules(text) {
  const rules = [];
  let depth = 0, selStart = 0, bodyStart = -1, selector = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "{") {
      if (depth === 0) { selector = text.slice(selStart, i).trim(); bodyStart = i + 1; }
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0) { rules.push({ selector, body: text.slice(bodyStart, i) }); selStart = i + 1; }
    } else if (ch === ";" && depth === 0) {
      selStart = i + 1; // @import / @charset
    }
  }
  return rules;
}

function declarations(body) {
  const out = {};
  // Only this block's own declarations (ignore nested rules if any).
  let flat = "", depth = 0;
  for (const ch of body) { if (ch === "{") depth++; else if (ch === "}") depth--; else if (depth === 0) flat += ch; }
  for (const m of flat.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
}

const rules = topLevelRules(css);
const base = {};
for (const r of rules) if (r.selector === ":root") Object.assign(base, declarations(r.body));
const THEMES = { light: ".theme-light", dark: ".theme-dark", colorful: ".theme-colorful" };
const scopes = {};
for (const [key, sel] of Object.entries(THEMES)) {
  const own = {};
  for (const r of rules) if (r.selector === sel) Object.assign(own, declarations(r.body));
  if (!Object.keys(own).length) throw new Error(`tokens.css: no ${sel} block`);
  scopes[key] = { own, all: { ...base, ...own } };
}

// ── Colour parsing ──────────────────────────────────────────────────────────
function splitTop(v, sep = ",") {
  const parts = []; let depth = 0, start = 0;
  for (let i = 0; i < v.length; i++) {
    if (v[i] === "(") depth++; else if (v[i] === ")") depth--;
    else if (v[i] === sep && depth === 0) { parts.push(v.slice(start, i)); start = i + 1; }
  }
  parts.push(v.slice(start));
  return parts.map((p) => p.trim());
}

function resolveVar(v, scope, seen) {
  const m = v.match(/^var\((--[\w-]+)\s*(?:,\s*(.+))?\)$/);
  if (!m) return null;
  if (seen.has(m[1])) return undefined;
  seen.add(m[1]);
  if (scope[m[1]] != null) return scope[m[1]];
  return m[2] ?? undefined;
}

function parseColor(raw, scope, seen = new Set()) {
  const v = raw.trim();
  if (v.startsWith("var(")) {
    const next = resolveVar(v, scope, seen);
    return next == null ? null : parseColor(next, scope, seen);
  }
  if (v === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  if (v === "white") return { r: 1, g: 1, b: 1, a: 1 };
  if (v === "black") return { r: 0, g: 0, b: 0, a: 1 };
  let m = v.match(/^#([0-9a-f]{3,8})$/i);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join("");
    const n = (i) => parseInt(h.slice(i, i + 2), 16) / 255;
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 };
  }
  m = v.match(/^rgba?\((.+)\)$/);
  if (m) {
    const inner = m[1].replace(/var\((--[\w-]+)\)/g, (_, name) => scope[name] ?? "");
    const parts = inner.split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const ch = (p) => (p.endsWith("%") ? parseFloat(p) * 2.55 : Number(p)) / 255;
    const a = parts[3] == null ? 1 : parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : Number(parts[3]);
    const c = { r: ch(parts[0]), g: ch(parts[1]), b: ch(parts[2]), a };
    return [c.r, c.g, c.b, c.a].some((x) => Number.isNaN(x)) ? null : c;
  }
  m = v.match(/^color-mix\(in (?:srgb|oklab|oklch),\s*(.+)\)$/);
  if (m) {
    const [left, right] = splitTop(m[1]);
    const pct = (s) => { const p = s.match(/\s(\d+(?:\.\d+)?)%$/); return p ? [s.slice(0, p.index).trim(), Number(p[1]) / 100] : [s, null]; };
    const [ca, pa] = pct(left), [cb, pb] = pct(right);
    const a = parseColor(ca, scope), b = parseColor(cb, scope);
    if (!a || !b) return null;
    const p = pa ?? (pb != null ? 1 - pb : 0.5);
    const alpha = a.a * p + b.a * (1 - p);
    if (alpha === 0) return { r: 0, g: 0, b: 0, a: 0 };
    const mix = (k) => (a[k] * a.a * p + b[k] * b.a * (1 - p)) / alpha;
    return { r: mix("r"), g: mix("g"), b: mix("b"), a: alpha };
  }
  return null;
}

/** Linear gradients → { angle, stops: [{ position, color }] } or null. */
function parseGradient(raw, scope, seen = new Set()) {
  let v = raw.trim();
  while (v.startsWith("var(")) {
    const next = resolveVar(v, scope, seen);
    if (next == null) return null;
    v = next.trim();
  }
  const m = v.match(/^linear-gradient\((.+)\)$/);
  if (!m) return null;
  const parts = splitTop(m[1]);
  let angle = 180;
  if (/^(-?\d+(?:\.\d+)?)deg$/.test(parts[0])) angle = parseFloat(parts.shift());
  else if (parts[0].startsWith("to ")) {
    const dir = parts.shift().slice(3);
    angle = { top: 0, right: 90, bottom: 180, left: 270, "top right": 45, "bottom right": 135, "bottom left": 225, "top left": 315 }[dir] ?? 180;
  }
  const stops = parts.map((p, i) => {
    const pm = p.match(/\s(-?\d+(?:\.\d+)?)%$/);
    const color = parseColor(pm ? p.slice(0, pm.index) : p, scope);
    return color ? { position: pm ? Number(pm[1]) / 100 : i / Math.max(parts.length - 1, 1), color } : null;
  });
  return stops.every(Boolean) && stops.length >= 2 ? { angle, stops } : null;
}

// ── Colour variables ────────────────────────────────────────────────────────
// Raw scales stay static; everything a theme block defines is a theme role.
const themeProps = new Set(Object.values(scopes).flatMap((s) => Object.keys(s.own)));
const SKIP = /(-rgb|-gradient|-gradient-hover|-shadow|-filter|-blur)$|^--(shadow|surface-shadow)-/;

function figmaName(prop) {
  const n = prop.slice(2);
  let m = n.match(/^color-([a-z]+)-(\d+)$/);
  if (m) return `palette/${m[1]}/${m[2]}`;
  m = n.match(/^primary-(\d+)$/);
  if (m) return `primary/${m[1]}`;
  if (!themeProps.has(prop) && !/^(text|btn|badge|card|surface|border|nav|dropdown)-/.test(n)) return null;
  m = n.match(/^palette-([a-z]+)-(\d+)$/);
  if (m) return `tonal/${m[1]}/${m[2]}`;
  m = n.match(/^color-(success|warning|error|info)(?:-(.+))?$/);
  if (m) return `status/${m[1]}${m[2] ? "-" + m[2] : ""}`;
  m = n.match(/^(surface|border|text|card|btn|badge|nav|dropdown|section|accent|primary|gradient)-(.+)$/);
  if (m) return `${m[1]}/${m[2]}`;
  if (["background", "foreground", "primary", "muted-foreground"].includes(n)) return `base/${n}`;
  return `other/${n}`;
}

const colors = [];
const allProps = new Set([...Object.keys(base), ...themeProps]);
for (const prop of allProps) {
  if (SKIP.test(prop)) continue;
  const name = figmaName(prop);
  if (!name) continue;
  const values = {};
  const aliases = {};
  let ok = true;
  for (const [key, s] of Object.entries(scopes)) {
    const raw = s.all[prop];
    if (raw == null || /gradient\(/.test(raw)) { ok = false; break; }
    const c = parseColor(raw, s.all);
    if (!c) { ok = false; break; }
    values[key] = c;
    const am = raw.match(/^var\((--[\w-]+)\)$/);
    aliases[key] = am ? am[1] : null;
  }
  if (ok) colors.push({ name, css: prop, values, aliases });
}
// Map alias css names to figma names once every name is known.
const byCss = Object.fromEntries(colors.map((c) => [c.css, c.name]));
for (const c of colors) for (const k of Object.keys(c.aliases)) c.aliases[k] = byCss[c.aliases[k]] ?? null;
colors.sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));

// Gradients the components paint with (per theme).
const GRADIENTS = ["--btn-primary-gradient", "--btn-primary-gradient-hover", "--gradient-cosmic"];
const gradients = {};
for (const g of GRADIENTS) {
  gradients[g] = {};
  for (const [key, s] of Object.entries(scopes)) gradients[g][key] = s.all[g] ? parseGradient(s.all[g], s.all) : null;
}

// ── Dimensions ──────────────────────────────────────────────────────────────
const px = (raw) => {
  const v = String(raw).trim();
  const clamp = v.match(/^clamp\((.+)\)$/);
  if (clamp) return px(splitTop(clamp[1])[2]); // desktop upper bound
  if (v.startsWith("var(")) { const next = resolveVar(v, base, new Set()); return next == null ? NaN : px(next); }
  if (v.endsWith("rem")) return parseFloat(v) * 16;
  return parseFloat(v);
};
const dimensions = [];
for (const prop of Object.keys(base)) {
  const m = prop.match(/^--(space|radius|icon-size|icon-surface-size|icon-surface-radius|btn-height|btn-padding-inline|btn-gap|btn-radius|btn-icon-box-size)-(.+)$/);
  if (!m) continue;
  const value = px(base[prop]);
  if (Number.isFinite(value) && value < 10000) dimensions.push({ name: `${m[1]}/${m[2]}`, css: prop, value });
}

// ── Type roles ──────────────────────────────────────────────────────────────
const HEADING = new Set(["display", "h1", "h2", "h3", "h4", "metric"]);
const MONO = new Set(["kicker", "ui-data"]);
const ROLES = ["display", "h1", "h2", "h3", "h4", "lead", "reading", "body", "body-sm", "caption", "micro", "kicker", "metric",
  "ui-title", "ui-heading", "ui-body", "ui-label", "ui-meta", "ui-data", "ui-metric"];
const typeStyles = ROLES.filter((r) => base[`--type-${r}-size`]).map((r) => ({
  key: r,
  size: px(base[`--type-${r}-size`]),
  lineHeight: Number(base[`--type-${r}-line`]),
  letterSpacingEm: parseFloat(base[`--type-${r}-track`] ?? "0"),
  weight: Number(base[`--type-${r}-weight`] ?? 400),
  uppercase: base[`--type-${r}-case`] === "uppercase",
  family: HEADING.has(r) ? "display" : MONO.has(r) ? "mono" : "text",
}));
const families = {
  display: base["--font-display"].split(",")[0].replace(/['"]/g, "").trim(),
  text: base["--font-text"].split(",")[0].replace(/['"]/g, "").trim(),
  mono: base["--font-mono"].split(",")[0].replace(/['"]/g, "").trim(),
};

// ── Shadows ─────────────────────────────────────────────────────────────────
function parseShadows(raw, scope) {
  return splitTop(raw).map((t) => {
    const colorAt = t.search(/(rgba?\(|var\(|color-mix|#)/);
    const nums = t.slice(0, colorAt).trim().split(/\s+/).map((n) => px(n));
    const color = parseColor(t.slice(colorAt), scope) ?? { r: 0, g: 0, b: 0, a: 0.1 };
    const [x = 0, y = 0, blur = 0, spread = 0] = nums;
    return { x, y, blur, spread, color };
  });
}
const SHADOWS = ["shadow-sm", "shadow-md", "shadow-lg", "shadow-xl", "surface-shadow-sm", "surface-shadow-md", "surface-shadow-lg", "shadow-card-light", "shadow-card-light-hover", "shadow-glow"];
const shadows = SHADOWS.filter((k) => base[`--${k}`]).map((k) => ({ name: k, layers: parseShadows(base[`--${k}`], scopes.light.all) }));

const TOKENS = { generatedFrom: "src/design-system/tokens.css", themes: Object.keys(THEMES), colors, gradients, dimensions, typeStyles, families, shadows };

// The core's eslint-disable line only matters while it is linted on its own.
const core = readFileSync(join(here, "plugin-core.js"), "utf8").replace(/^\/\* eslint-disable[^\n]*\n/, "");
const src = core + "\n" + readFileSync(join(here, "plugin-src.js"), "utf8");
const header =
  "// GENERATED by tools/figma/build.mjs from src/design-system/tokens.css. Do not edit:\n" +
  "// change plugin-core.js, plugin-src.js or the tokens, then run `node tools/figma/build.mjs`.\n";
writeFileSync(join(here, "plugin", "code.js"), `${header}const TOKENS = ${JSON.stringify(TOKENS, null, 1)};\n\n${src}`);
console.log(
  `tools/figma/plugin/code.js: ${colors.length} colours x ${Object.keys(THEMES).length} themes, ${dimensions.length} dimensions, ` +
    `${typeStyles.length} text styles, ${shadows.length} shadows, gradients: ` +
    Object.entries(gradients).map(([k, v]) => `${k}[${Object.entries(v).filter(([, g]) => g).map(([t]) => t)}]`).join(" "),
);
