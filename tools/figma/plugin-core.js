/* eslint-disable @typescript-eslint/no-unused-vars -- these helpers are used by plugin-src.js; build.mjs concatenates both files into plugin/code.js. */
/* alux.space design system generator for Figma: core (variables, styles,
 * helpers). build.mjs concatenates TOKENS + this file + plugin-src.js
 * (components and page) into plugin/code.js.
 *
 * Themes: Daylight Paper (light), Obsidian Emerald (dark), Cosmic Aurora
 * (colorful). On a Figma plan with multiple modes they are three modes of
 * "Alux / Color"; on a one-mode plan (Starter) each theme gets a collection of
 * its own with the same variable names, and the theme previews rebind to it.
 */

const PAGE_NAME = "alux.space";
const ROOT_NAME = "alux.space Design System";
const COLOR_COLLECTION = "Alux / Color";
const DIM_COLLECTION = "Alux / Dimension";
const STYLE_PREFIX = "Alux/";
const GENERATED_KEY = "alux-generated";
const THEME_LABEL = { light: "Light", dark: "Dark", colorful: "Colorful" };
const THEME_TITLE = { light: "Daylight Paper", dark: "Obsidian Emerald", colorful: "Cosmic Aurora" };

const V = {
  color: { light: {}, dark: {}, colorful: {} }, // theme → name → Variable
  nameById: {},
  modes: null, // theme → modeId when one collection holds every theme
  collection: null,
  dim: {},
};
const S = { text: {}, fx: {} };
const ICONS = {};
const FONTS = {};

// ── Paint and layout helpers ──────────────────────────────────────────────

function rgba(c) { return { r: c.r, g: c.g, b: c.b, a: c.a }; }

function paint(name, opacity) {
  const v = V.color.light[name];
  if (!v) throw new Error("Missing colour variable: " + name);
  let p = figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", v);
  if (opacity != null) p = Object.assign({}, p, { opacity: opacity });
  return p;
}

function fill(node, name, opacity) { node.fills = name ? [paint(name, opacity)] : []; }

function stroke(node, name, opacity, weight) {
  node.strokes = [paint(name, opacity)];
  node.strokeWeight = weight || 1;
  node.strokeAlign = "INSIDE";
}

/** CSS angle (0 = to top, 90 = to right) → Figma gradient paint. */
function gradientPaint(g, opacity) {
  const rad = ((g.angle - 90) * Math.PI) / 180;
  const cos = Math.cos(rad), sin = Math.sin(rad);
  return {
    type: "GRADIENT_LINEAR",
    opacity: opacity == null ? 1 : opacity,
    gradientTransform: [[cos, sin, 0.5 - cos / 2 - sin / 2], [-sin, cos, 0.5 + sin / 2 - cos / 2]],
    gradientStops: g.stops.map(function (s) { return { position: s.position, color: rgba(s.color) }; }),
  };
}

function lightValue(name) {
  const t = TOKENS.colors.find(function (c) { return c.name === name; });
  if (!t) throw new Error("Missing colour token: " + name);
  return t.values.light;
}

/** Gradient through colour variables (stops bound where Figma allows it). */
function setVarGradient(node, names, angle, opacity) {
  const g = {
    angle: angle == null ? 90 : angle,
    stops: names.map(function (n, i) { return { position: i / (names.length - 1), color: lightValue(n) }; }),
  };
  const plain = gradientPaint(g, opacity);
  const bound = Object.assign({}, plain, {
    gradientStops: plain.gradientStops.map(function (s, i) {
      return Object.assign({}, s, { boundVariables: { color: figma.variables.createVariableAlias(V.color.light[names[i]]) } });
    }),
  });
  try { node.fills = [bound]; } catch { node.fills = [plain]; }
}

function setGradient(node, g, opacity) { node.fills = [gradientPaint(g, opacity)]; }

/** Text with a raw size and weight, for one-offs outside the type roles. */
function rawText(chars, size, weight, colorName, name, opacity, role) {
  const t = figma.createText();
  t.fontName = fontFor(role || "text", weight);
  t.fontSize = size;
  t.characters = chars;
  t.name = name || chars;
  if (colorName) fill(t, colorName, opacity);
  return t;
}

/** Drop shadows from literal layers: [x, y, blur, spread, {r,g,b,a}]. */
function dropShadows(node, layers) {
  node.effects = layers.map(function (l) {
    return {
      type: "DROP_SHADOW", visible: true, blendMode: "NORMAL", showShadowBehindNode: false,
      offset: { x: l[0], y: l[1] }, radius: l[2], spread: l[3], color: l[4],
    };
  });
}

function withAlpha(c, a) { return { r: c.r, g: c.g, b: c.b, a: a }; }

function radius(node, key) {
  const d = V.dim[key.indexOf("/") >= 0 ? key : "radius/" + key];
  if (!d) throw new Error("Missing radius: " + key);
  node.cornerRadius = d.value;
  if (d.value >= 9999) return;
  for (const corner of ["topLeftRadius", "topRightRadius", "bottomLeftRadius", "bottomRightRadius"]) {
    node.setBoundVariable(corner, d.variable);
  }
}

function dim(name) {
  const d = V.dim[name];
  if (!d) throw new Error("Missing dimension: " + name);
  return d.value;
}

async function shadow(node, key) {
  if (!key) { node.effects = []; return; }
  await node.setEffectStyleIdAsync(S.fx[key].id);
}

function layout(node, o) {
  node.layoutMode = o.dir || "HORIZONTAL";
  node.itemSpacing = o.gap || 0;
  node.paddingLeft = node.paddingRight = o.px || 0;
  node.paddingTop = node.paddingBottom = o.py || 0;
  node.primaryAxisAlignItems = o.justify || "MIN";
  node.counterAxisAlignItems = o.align || "MIN";
  const horizontal = node.layoutMode === "HORIZONTAL";
  const fixedW = o.w != null, fixedH = o.h != null;
  node.primaryAxisSizingMode = (horizontal ? fixedW : fixedH) ? "FIXED" : "AUTO";
  node.counterAxisSizingMode = (horizontal ? fixedH : fixedW) ? "FIXED" : "AUTO";
  if (fixedW || fixedH) node.resize(fixedW ? o.w : Math.max(node.width, 1), fixedH ? o.h : Math.max(node.height, 1));
  return node;
}

function frame(name, o) {
  const f = figma.createFrame();
  f.name = name;
  f.fills = [];
  f.clipsContent = false;
  if (o) layout(f, o);
  return f;
}

function component(name, o) {
  const c = figma.createComponent();
  c.name = name;
  c.fills = [];
  c.clipsContent = false;
  if (o) layout(c, o);
  return c;
}

function add(parent, child, sizing) {
  parent.appendChild(child);
  if (sizing && sizing.fillW) child.layoutSizingHorizontal = "FILL";
  if (sizing && sizing.fillH) child.layoutSizingVertical = "FILL";
  if (sizing && sizing.grow) child.layoutGrow = 1;
  return child;
}

async function text(chars, styleName, colorName, name, opacity) {
  const t = figma.createText();
  const style = S.text[styleName];
  if (!style) throw new Error("Missing text style: " + styleName);
  await t.setTextStyleIdAsync(style.id);
  t.characters = chars;
  t.name = name || chars;
  if (colorName) fill(t, colorName, opacity);
  return t;
}

function icon(key, colorName, size, opacity) {
  if (!ICONS[key]) throw new Error("Missing icon: " + key);
  const inst = ICONS[key].createInstance();
  inst.name = "Icon";
  if (size && size !== 16) inst.rescale(size / 16);
  tint(inst, colorName, opacity);
  return inst;
}

function tint(node, colorName, opacity) {
  const p = [paint(colorName, opacity)];
  for (const n of node.findAll(function (x) { return x.type === "VECTOR" || x.type === "ELLIPSE" || x.type === "RECTANGLE"; })) {
    if (n.strokes && n.strokes.length) n.strokes = p;
    if (n.fills && n.fills.length) n.fills = p;
  }
}

function variantName(props) {
  return Object.keys(props).map(function (k) { return k + "=" + props[k]; }).join(", ");
}

function targetsOf(node) { return node.type === "COMPONENT_SET" ? node.children : [node]; }
function refs(n, extra) { n.componentPropertyReferences = Object.assign({}, n.componentPropertyReferences || {}, extra); }

function bindText(node, prop, def, layer) {
  const key = node.addComponentProperty(prop, "TEXT", def);
  for (const c of targetsOf(node)) for (const n of c.findAll(function (x) { return x.type === "TEXT" && x.name === layer; })) refs(n, { characters: key });
}

function bindBool(node, prop, def, layer) {
  const key = node.addComponentProperty(prop, "BOOLEAN", def);
  for (const c of targetsOf(node)) for (const n of c.findAll(function (x) { return x.name === layer; })) refs(n, { visible: key });
}

function bindSwap(node, prop, defComponent, layer) {
  const key = node.addComponentProperty(prop, "INSTANCE_SWAP", defComponent.id);
  for (const c of targetsOf(node)) for (const n of c.findAll(function (x) { return x.type === "INSTANCE" && x.name === layer; })) refs(n, { mainComponent: key });
}

function variantSet(name, comps, width) {
  const set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = name;
  set.layoutMode = "HORIZONTAL";
  set.layoutWrap = "WRAP";
  set.itemSpacing = 24;
  set.counterAxisSpacing = 24;
  set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 32;
  set.counterAxisAlignItems = "CENTER";
  set.primaryAxisSizingMode = "FIXED";
  set.counterAxisSizingMode = "AUTO";
  set.resize(width, set.height);
  fill(set, "base/background");
  stroke(set, "base/primary", 0.5);
  set.dashPattern = [6, 4];
  set.cornerRadius = 16;
  return set;
}

function defaultVariant(set, props) {
  const name = variantName(props);
  return set.children.find(function (c) { return c.name === name; }) || set.defaultVariant;
}

// ── Variables ─────────────────────────────────────────────────────────────

async function collection(name) {
  const all = await figma.variables.getLocalVariableCollectionsAsync();
  return all.find(function (c) { return c.name === name; }) || figma.variables.createVariableCollection(name);
}

const existingVariables = {};
async function variable(coll, name, type) {
  if (!existingVariables[type]) existingVariables[type] = await figma.variables.getLocalVariablesAsync(type);
  return existingVariables[type].find(function (v) { return v.variableCollectionId === coll.id && v.name === name; }) ||
    figma.variables.createVariable(name, coll, type);
}

async function fillThemeVariables(coll, theme, modeId, into) {
  for (const t of TOKENS.colors) {
    const v = await variable(coll, t.name, "COLOR");
    v.description = t.css;
    v.setVariableCodeSyntax("WEB", "var(" + t.css + ")");
    into[t.name] = v;
    V.nameById[v.id] = t.name;
  }
  for (const t of TOKENS.colors) {
    const alias = t.aliases[theme];
    const value = alias && into[alias] && alias !== t.name
      ? figma.variables.createVariableAlias(into[alias])
      : rgba(t.values[theme]);
    into[t.name].setValueForMode(modeId, value);
  }
}

async function buildColorVariables() {
  const coll = await collection(COLOR_COLLECTION);
  V.collection = coll;
  const first = coll.modes[0].modeId;
  coll.renameMode(first, THEME_LABEL.light);
  const modes = { light: first };
  let multiMode = true;
  for (const theme of ["dark", "colorful"]) {
    const existing = coll.modes.find(function (m) { return m.name === THEME_LABEL[theme]; });
    if (existing) { modes[theme] = existing.modeId; continue; }
    try { modes[theme] = coll.addMode(THEME_LABEL[theme]); } catch { multiMode = false; break; }
  }

  if (multiMode) {
    V.modes = modes;
    // One variable set, three modes: fill each mode, sharing the same variables.
    for (const theme of TOKENS.themes) await fillThemeVariables(coll, theme, modes[theme], V.color.light);
    V.color.dark = V.color.light;
    V.color.colorful = V.color.light;
    return;
  }

  // One-mode plan: a collection per theme, same names.
  await fillThemeVariables(coll, "light", first, V.color.light);
  for (const theme of ["dark", "colorful"]) {
    const c = await collection(COLOR_COLLECTION + " " + THEME_LABEL[theme]);
    const mode = c.modes[0].modeId;
    c.renameMode(mode, THEME_LABEL[theme]);
    await fillThemeVariables(c, theme, mode, V.color[theme]);
  }
}

async function buildDimensionVariables() {
  const coll = await collection(DIM_COLLECTION);
  const mode = coll.modes[0].modeId;
  coll.renameMode(mode, "Default");
  for (const t of TOKENS.dimensions) {
    const v = await variable(coll, t.name, "FLOAT");
    v.setValueForMode(mode, t.value);
    v.description = t.css;
    v.setVariableCodeSyntax("WEB", "var(" + t.css + ")");
    const group = t.name.split("/")[0];
    v.scopes = group.indexOf("radius") >= 0 ? ["CORNER_RADIUS"] : group === "space" || group === "btn-gap" || group === "btn-padding-inline" ? ["GAP", "WIDTH_HEIGHT"] : ["WIDTH_HEIGHT"];
    V.dim[t.name] = { variable: v, value: t.value };
  }
}

/** Point every bound colour in a subtree at the same-named variable of another theme. */
function applyTheme(rootNode, theme) {
  if (theme === "light") return;
  if (V.modes) {
    rootNode.setExplicitVariableModeForCollection(V.collection, V.modes[theme]);
    return;
  }
  const target = V.color[theme];
  const swap = function (paints) {
    if (!Array.isArray(paints)) return null;
    let changed = false;
    const next = paints.map(function (p) {
      if (p.gradientStops) {
        let stopChanged = false;
        const stops = p.gradientStops.map(function (s) {
          const r = s.boundVariables && s.boundVariables.color;
          const n = r && V.nameById[r.id];
          const tv = n && target[n];
          if (!tv || tv.id === r.id) return s;
          stopChanged = true;
          return Object.assign({}, s, { boundVariables: { color: figma.variables.createVariableAlias(tv) } });
        });
        if (!stopChanged) return p;
        changed = true;
        return Object.assign({}, p, { gradientStops: stops });
      }
      const ref = p.boundVariables && p.boundVariables.color;
      const name = ref && V.nameById[ref.id];
      const v = name && target[name];
      if (!v || v.id === ref.id) return p;
      changed = true;
      return figma.variables.setBoundVariableForPaint(p, "color", v);
    });
    return changed ? next : null;
  };
  const nodes = [rootNode].concat(rootNode.findAll(function () { return true; }));
  for (const n of nodes) {
    if ("fills" in n) { const f = swap(n.fills); if (f) { try { n.fills = f; } catch { /* stop binding unsupported: keep Light stops */ } } }
    if ("strokes" in n) { const s = swap(n.strokes); if (s) n.strokes = s; }
  }
}

// ── Styles ────────────────────────────────────────────────────────────────

async function pickFonts() {
  const fonts = await figma.listAvailableFontsAsync();
  const stylesOf = function (family) {
    const styles = {};
    for (const f of fonts) {
      if (f.fontName.family !== family) continue;
      const key = f.fontName.style.toLowerCase().replace(/\s+/g, "");
      if (["regular", "medium", "semibold", "bold"].indexOf(key) >= 0) styles[key] = f.fontName.style;
    }
    return styles.regular ? styles : null;
  };
  const choices = {
    display: [TOKENS.families.display, TOKENS.families.text, "Inter"],
    text: [TOKENS.families.text, "Inter"],
    mono: [TOKENS.families.mono, "Roboto Mono", "Inter"],
  };
  for (const role of Object.keys(choices)) {
    for (const family of choices[role]) {
      const styles = stylesOf(family);
      if (styles) { FONTS[role] = { family: family, styles: styles }; break; }
    }
    if (!FONTS[role]) FONTS[role] = { family: "Inter", styles: { regular: "Regular", medium: "Medium", semibold: "Semi Bold", bold: "Bold" } };
    for (const w of [400, 500, 600, 700]) await figma.loadFontAsync(fontFor(role, w));
  }
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
}

function fontFor(role, weight) {
  const f = FONTS[role];
  const want = { 400: "regular", 500: "medium", 600: "semibold", 700: "bold" }[weight] || "regular";
  return { family: f.family, style: f.styles[want] || f.styles.regular };
}

function styleTitle(key) {
  return key.replace(/^ui-/, "UI ").replace(/(^|[\s-])(\w)/g, function (_, s, c) { return (s === "-" ? " " : s) + c.toUpperCase(); });
}

async function buildTextStyles() {
  const existing = await figma.getLocalTextStylesAsync();
  const defs = TOKENS.typeStyles.map(function (t) { return Object.assign({ name: styleTitle(t.key) }, t); });
  const by = function (k) { return TOKENS.typeStyles.find(function (s) { return s.key === k; }); };
  // Weight variants the components need.
  defs.push(Object.assign({}, by("ui-body"), { name: "UI Body/Medium", weight: 500 }));
  defs.push(Object.assign({}, by("body"), { name: "Body/Medium", weight: 500 }));
  defs.push(Object.assign({}, by("ui-meta"), { name: "UI Meta/Medium", weight: 500 }));
  defs.push(Object.assign({}, by("ui-body"), { name: "UI Body/SemiBold", weight: 600 }));

  for (const d of defs) {
    const full = STYLE_PREFIX + d.name;
    const style = existing.find(function (s) { return s.name === full; }) || figma.createTextStyle();
    style.name = full;
    style.fontName = fontFor(d.family, d.weight);
    style.fontSize = d.size;
    style.lineHeight = { unit: "PERCENT", value: Math.round(d.lineHeight * 1000) / 10 };
    style.letterSpacing = { unit: "PERCENT", value: Math.round(d.letterSpacingEm * 1000) / 10 };
    style.textCase = d.uppercase ? "UPPER" : "ORIGINAL";
    style.description = "--type-" + d.key + "-*";
    S.text[d.name] = style;
  }
}

async function buildEffectStyles() {
  const existing = await figma.getLocalEffectStylesAsync();
  for (const s of TOKENS.shadows) {
    const name = STYLE_PREFIX + "Shadow/" + s.name;
    const style = existing.find(function (e) { return e.name === name; }) || figma.createEffectStyle();
    style.name = name;
    style.description = "--" + s.name;
    style.effects = s.layers.map(function (l) {
      return {
        type: "DROP_SHADOW", visible: true, blendMode: "NORMAL", showShadowBehindNode: false,
        color: rgba(l.color), offset: { x: l.x, y: l.y }, radius: l.blur, spread: l.spread,
      };
    });
    S.fx[s.name] = style;
  }
}

// ── Icons ─────────────────────────────────────────────────────────────────
// Placeholder strokes for component slots; the site uses Font Awesome 7 Duotone.
const ICON_SVG = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  warning: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  "x-circle": '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
};

function buildIcons() {
  const row = frame("Icons", { dir: "HORIZONTAL", gap: 16 });
  for (const key of Object.keys(ICON_SVG)) {
    const svg = figma.createNodeFromSvg(
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      ICON_SVG[key] + "</svg>",
    );
    const c = component("Icon/" + key);
    c.resize(16, 16);
    for (const child of svg.children.slice()) {
      c.appendChild(child);
      child.constraints = { horizontal: "SCALE", vertical: "SCALE" };
    }
    svg.remove();
    tint(c, "base/foreground", 0.7);
    row.appendChild(c);
    ICONS[key] = c;
  }
  return row;
}
