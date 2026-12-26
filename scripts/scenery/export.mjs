// node scripts/scenery/export.mjs <world> <manifest.json or its folder> [<another>…]
// npm run scenery -- <world> <manifest.json or its folder>
//
// Turns the masters of one world into the pictures the site serves (public/scenery/<world>),
// writes src/scenery/<world>/pictures.ts and stand-ins.ts, and says what every picture costs.
// Stops with an error when a budget is broken. Name all manifests of the world at once; a
// later one replaces pictures of an earlier one. Pictures whose master and settings did not
// change come from .cache next to the manifest, so running it again is quick.
//
// Every size is written as AVIF and as WebP: one host of the site can only show WebP.
//
// A manifest is a list of { name, mode: "day" | "night", master, x, y, width, height }.
// Day is the light appearance, night the dark one.
// - Layers of the landscape say where they stand: z, at, shown, front, detail (LayerDepth in
//   src/design-system/space/camera.ts). Their places are on the board of 1600 × 1000.
// - Parts of the door are called wall, frame (the edge of the opening, sharper than the wall),
//   reveal, leaf and spill, or say box: "door". Their places are on the board of 800 × 850.
//   The leaf is drawn ajar, as src/scenery/doors.ts says. The wall may give its edge: the flat
//   colour it ends on.
// - room, mark (a post beside the path), end (the closing shot), rest (one calm view) and the
//   like stand on their own. "<name>-light" is a light that pulses in one of them.
// - life: "drift" | "pulse" | "swell" | "sway" | false, if the name doesn't tell (see LIVES).
// - "<name>-phone", or screen: "phone", is a version composed for an upright phone. Without
//   one, phones get the part of the wide picture they can see. only: "wide" | "phone" is for
//   one kind of screen; so are details, and pictures of a manifest that names its screens.
// - The wall may give sides: [[y, colour], …], how that flat colour changes on its way down, or
//   two such lists, for its left and its right.
// - One light may have pictures the other lacks.
// Everything is composed for a page that reads from left to right; the site mirrors it.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const WORLDS = ["original", "nebula", "multiverse", "hextech", "trisolaris"];
const MODES = ["day", "night"];
const [world, ...sources] = process.argv.slice(2);
if (!WORLDS.includes(world) || !sources.length) {
  console.error(`node scripts/scenery/export.mjs <${WORLDS.join("|")}> <manifest.json or its folder> [<another>…]`);
  process.exit(2);
}
const OUT = path.join(ROOT, "public/scenery", world);
const CODE = path.join(ROOT, "src/scenery", world);
sharp.concurrency(2);

/** In KB, for one light. scripts/scenery/check-weight.mjs measures the same on the finished page. */
const BUDGET = {
  "wall and leaves": { wide: 60, phone: 35, of: ({ name }) => /^(wall|reveal|leaf.*)$/.test(name) },
  "first screen": { wide: 150, phone: 70, of: ({ first }) => first },
  "last shot": { wide: 45, phone: 25, of: ({ name }) => name === "end" },
  "whole page": { wide: 380, phone: 180, of: ({ name }) => name !== "rest" },
};

/**
 * wide, phone: pixels per board unit. A 1440px screen shows 0.9 pixels per unit, and a
 * phone, at one and a half pixels per dot, 0.65. quality is AVIF's; the larger of two sizes
 * is only for dense screens and gets less.
 */
const USUAL = { wide: [1, 1.35], phone: [0.7], quality: 45 };
const SETTINGS = {
  // Nothing but soft changes of colour, where every block of a careless picture shows.
  sky: { wide: [0.4], phone: [0.4], quality: 82 },
  // On the board of the door a unit is 0.75 pixels on a desktop.
  wall: { wide: [0.8, 1.1], phone: [0.65] },
  reveal: { wide: [0.8], phone: [0.65] },
  leaf: { wide: [0.8, 1.1], phone: [0.65] },
  // You walk right past it.
  frame: { wide: [1.2], phone: [1] },
  spill: { wide: [0.3], phone: [0.3], quality: 50 },
  light: { wide: [0.25], phone: [0.25], quality: 50 },
  figure: { wide: [2], phone: [1.6], quality: 60 },
  mark: { wide: [1.5, 3], phone: [2], quality: 50 },
  end: { wide: [1, 1.35], phone: [0.8] },
  // One flat view of the world, for small openings and quiet pages.
  rest: { wide: [0.14, 0.4, 0.8], phone: [0.2, 0.8] },
};
/** What a single world needs differently: { <world>: { <picture>: { … } } }. */
const OWN = {};
const settingsOf = (name) => {
  const kind = name.startsWith("leaf") ? "leaf" : lightOn(name) ? "light" : name;
  return { ...USUAL, ...SETTINGS[kind], ...OWN[world]?.[kind] };
};
/** Pictures that fill a box of their own. They have no place in the landscape. */
const ALONE = /^(end|rest|room|mark)(-light|-shadow)?$/;
/** Never left out, whatever the manifest says: without one of them it is another world. */
const ESSENTIAL = /^(sky|sea|island|shore)$/;
/** The picture a light belongs to. */
const lightOn = (name) => /^(end|rest|room|mark)-light$/.exec(name)?.[1];
const LIVES = { pulse: /lamp|lantern|beacon|-light$/, drift: /mist|cloud|haze|snow/, swell: /glow|halo|shaft|beam|aurora/, sway: /reeds|flag/ };
const DOOR = /^(wall|frame|reveal|spill|leaf(-left|-right)?)$/;

/* ── Reading the manifests ──────────────────────────────── */
const entries = new Map();
for (const source of sources) {
  const file = statSync(source).isDirectory() ? path.join(source, "manifest.json") : source;
  const list = JSON.parse(readFileSync(file, "utf8"));
  for (const raw of Array.isArray(list) ? list : list.pictures) {
    const entry = Object.fromEntries(Object.entries(raw).filter(([, value]) => value !== null));
    const [, called, upright] = /^(.*?)(-phone)?$/.exec(entry.name);
    const stem = called;
    const phone = Boolean(upright) || entry.screen === "phone";
    const name = stem + (phone ? "-phone" : "");
    const master = path.resolve(path.dirname(file), entry.master);
    if (ALONE.test(stem)) for (const key of ["z", "at", "shown", "front", "detail"]) delete entry[key];
    // Also understood as steps: [[from, 0], [solid, 1], …].
    if (Array.isArray(entry.shown?.[0])) {
      const [first, ...others] = entry.shown.map(([z]) => z);
      entry.shown = entry.shown[0][1] ? [0, 0, first, others[0]] : [first, others[0], others[1] ?? 98, others[2] ?? 99];
    }
    // A picture with a new version for one screen doesn't keep the old one for the other.
    for (const old of [`${stem}/${entry.mode}`, `${stem}-phone/${entry.mode}`]) if (entries.has(old) && entries.get(old).source !== source) entries.delete(old);
    const only = entry.only ?? (entry.screen === "wide" || entry.detail ? "wide" : undefined);
    if (ESSENTIAL.test(stem)) delete entry.detail;
    entries.set(`${name}/${entry.mode}`, { ...entry, name, stem, only, source, master, cache: path.join(path.dirname(file), ".cache") });
    const { width, height } = await sharp(master).metadata();
    const off = Math.abs(width / height / (entry.width / entry.height) - 1);
    if (off > 0.01) console.warn(`${name}, ${entry.mode}: the master is ${(off * 100).toFixed(0)}% wider or narrower than its place.`);
  }
}
const find = (name, mode) => entries.get(`${name}/${mode}`);
const doorPart = (entry) => entry.box === "door" || DOOR.test(entry.stem);

/** The part of a picture an upright phone ever sees, however far away it looks. */
function phoneWindow(entry) {
  const { x, y, width, height, z, at = 0, shown } = entry;
  const cut = (from, to) => ({ x: Math.max(x, Math.round(from)), y, height, width: Math.min(x + width, Math.round(to)) - Math.max(x, Math.round(from)) });
  if (entry.name.endsWith("-phone") && z === undefined) return { x, y, width, height };
  if (doorPart(entry)) return cut(-200, 1000);
  if (entry.name === "end" || entry.name === "end-light") return cut(1088 - height * 0.21, 1088 + height * 0.21);
  if (z === undefined) return { x, y, width, height };
  // Phones look at x = 1088, and see 1200 units at most.
  const half = 600 * (z - Math.max(0.28, shown?.[0] ?? 0)) / (z - at);
  return cut(1088 - half, 1088 + half);
}

/* ── Making the pictures ────────────────────────────────── */
/** Gives transparent pixels the colour of their neighbours: no dark fringes, fewer bytes. */
async function bleed(image, width, height) {
  const { data } = await image.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let clear = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 255) clear++;
  if (!clear) return sharp(data, { raw: { width, height, channels: 4 } }).removeAlpha();
  // Averages of ever larger neighbourhoods; every pixel takes the smallest that holds colour.
  let level = { width, height, sums: Float32Array.from(data, (value, i) => (i % 4 === 3 ? value : value * data[i - (i % 4) + 3]) / 255) };
  const levels = [level];
  while (level.width > 1 || level.height > 1) {
    const [w, h] = [Math.ceil(level.width / 2), Math.ceil(level.height / 2)];
    const sums = new Float32Array(w * h * 4);
    for (let y = 0; y < level.height; y++) for (let x = 0; x < level.width; x++) for (let c = 0; c < 4; c++) sums[((y >> 1) * w + (x >> 1)) * 4 + c] += level.sums[(y * level.width + x) * 4 + c];
    levels.push(level = { width: w, height: h, sums });
  }
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 4;
    if (data[i + 3] > 250) continue;
    for (let n = 1; n < levels.length; n++) {
      const at = ((y >> n) * levels[n].width + (x >> n)) * 4;
      const weight = levels[n].sums[at + 3];
      if (weight < 0.5) continue;
      for (let c = 0; c < 3; c++) data[i + c] = Math.round((data[i + c] * data[i + 3] + (levels[n].sums[at + c] / weight) * (255 - data[i + 3])) / 255);
      break;
    }
  }
  return sharp(data, { raw: { width, height, channels: 4 } });
}

const hashes = new Map();
const hashOf = (file) => hashes.get(file) ?? hashes.set(file, createHash("sha1").update(readFileSync(file)).digest("hex")).get(file);
const keyOf = (...parts) => createHash("sha1").update(JSON.stringify([7, ...parts])).digest("hex").slice(0, 20);

/** One file in one size, from the cache if nothing about it changed. */
async function make(entry, box, width, encode) {
  const cached = path.join(entry.cache, keyOf(hashOf(entry.master), [entry.x, entry.y, entry.width, entry.height], box, width, encode));
  if (existsSync(cached)) return readFileSync(cached);
  const { width: pixels, height: lines } = await sharp(entry.master).metadata();
  const [sx, sy] = [pixels / entry.width, lines / entry.height];
  const height = Math.max(1, Math.round(width * box.height / box.width));
  // Where the box goes beyond the master, its last line goes on: skies end too low for tall phones.
  const above = Math.max(0, Math.round((entry.y - box.y) * sy));
  const left = Math.max(0, Math.round((box.x - entry.x) * sx));
  const top = Math.max(0, Math.round((box.y - entry.y) * sy));
  const part = await sharp(entry.master).toColourspace("srgb")
    .extract({ left, top, width: Math.min(pixels - left, Math.round(box.width * sx)), height: Math.min(lines - top, Math.round(box.height * sy) - above) })
    .extend({ top: above, extendWith: "copy" }).png({ compressionLevel: 1 }).toBuffer();
  const buffer = await (await bleed(sharp(part).resize(width, height, { fit: "fill", kernel: "lanczos3" }), width, height)).toFormat(encode.format, encode.options).toBuffer();
  mkdirSync(entry.cache, { recursive: true });
  writeFileSync(cached, buffer);
  return buffer;
}

const avif = (quality) => ({ format: "avif", options: { quality, effort: 7, chromaSubsampling: "4:2:0" } });
const webp = (quality) => ({ format: "webp", options: { quality: Math.min(92, Math.round(quality * 1.35)), alphaQuality: 80, effort: 6, smartSubsample: true } });

/** A few pixels that stand in for the picture until it is there. */
async function standIn(entry) {
  const box = boxOf(entry);
  const width = Math.min(28, Math.max(8, Math.round(Math.sqrt(260 * entry.width / entry.height))));
  for (const quality of [40, 25, 12, 1]) {
    const buffer = await make(entry, box, width, { format: "webp", options: { quality, alphaQuality: quality, effort: 6 } });
    if (buffer.length <= 300 || quality === 1) return buffer.toString("base64");
  }
}

/** The whole landscape in one picture, as you see it from the distance it is drawn for. */
async function rest(mode) {
  if (find("rest", mode)) return;
  const layers = [...entries.values()].filter((entry) => entry.mode === mode && entry.name === entry.stem && entry.z > 2 && !entry.front && !(entry.shown?.[0] > 2)).sort((a, b) => b.z - a.z);
  if (!layers.length) return;
  const y = Math.max(-900, ...layers.filter(({ name }) => name === "sky").map((sky) => sky.y));
  const place = { x: -420, y, width: 2440, height: 1320 - y };
  const density = 0.8;
  const [width, height] = [place.width * density, place.height * density].map(Math.round);
  const { cache } = layers[0];
  const master = path.join(cache, `${keyOf("rest", layers.map((layer) => [hashOf(layer.master), layer.x, layer.y, layer.width, layer.height, layer.z, layer.at]), place)}.png`);
  if (!existsSync(master)) {
    const pieces = await Promise.all(layers.map(async (layer) => {
      const scale = (layer.z - (layer.at ?? 0)) / (layer.z - 2);
      const at = [(800 + (layer.x - 800) * scale - place.x) * density, (580 + (layer.y - 580) * scale - place.y) * density].map(Math.round);
      const size = [layer.width * scale * density, layer.height * scale * density].map(Math.round);
      const [left, top] = at.map((value) => Math.max(0, -value));
      const seen = { left, top, width: Math.min(size[0] - left, width - Math.max(0, at[0])), height: Math.min(size[1] - top, height - Math.max(0, at[1])) };
      return { input: await sharp(await sharp(layer.master).toColourspace("srgb").resize(...size, { fit: "fill" }).png().toBuffer()).extract(seen).png().toBuffer(), left: Math.max(0, at[0]), top: Math.max(0, at[1]) };
    }));
    mkdirSync(cache, { recursive: true });
    await sharp({ create: { width, height, channels: 3, background: "#000" } }).composite(pieces).png().toFile(master);
  }
  return { name: "rest", stem: "rest", mode, master, cache, ...place };
}
const REST = { wide: { x: 0, y: -40, width: 1600, height: 1000 }, phone: { x: 708, y: -760, width: 760, height: 1640 } };

/** A master on a board of another size: what goes beyond it is cut off, what is missing is clear. */
async function onBoard(entry, box, density) {
  const master = path.join(entry.cache, `${keyOf("board", hashOf(entry.master), [entry.x, entry.y, entry.width, entry.height], box, density)}.png`);
  if (!existsSync(master)) {
    mkdirSync(entry.cache, { recursive: true });
    const [width, height] = [box.width * density, box.height * density].map(Math.round);
    const size = [entry.width * density, entry.height * density].map(Math.round);
    const at = [(entry.x - box.x) * density, (entry.y - box.y) * density].map(Math.round);
    const [left, top] = at.map((value) => Math.max(0, -value));
    const seen = { left, top, width: Math.min(size[0] - left, width - Math.max(0, at[0])), height: Math.min(size[1] - top, height - Math.max(0, at[1])) };
    const whole = await sharp(entry.master).ensureAlpha().resize(...size, { fit: "fill" }).png().toBuffer();
    const input = await sharp(whole).extract(seen).png().toBuffer();
    await sharp({ create: { width, height, channels: 4, background: "#0000" } }).composite([{ input, left: Math.max(0, at[0]), top: Math.max(0, at[1]) }]).png().toFile(master);
  }
  return { ...entry, master, ...box };
}

const baseOf = (entry) => find(lightOn(entry.stem) + entry.name.slice(entry.stem.length), entry.mode);
const boxFrom = ({ x, y, width, height }) => ({ x, y, width, height });

/** A post grows to both sides until the glow of its lantern has room: its line stays in the middle. */
async function roomForGlow(entry) {
  const base = baseOf(entry);
  if (entry.stem !== "mark-light" || !base) return;
  const middle = base.x + base.width / 2;
  const half = Math.ceil(Math.max(base.width / 2, middle - entry.x, entry.x + entry.width - middle));
  const y = Math.min(base.y, entry.y);
  const height = Math.max(base.y + base.height, entry.y + entry.height) - y;
  if (half * 2 === base.width && height === base.height) return;
  const { width: pixels } = await sharp(base.master).metadata();
  entries.set(`${base.name}/${base.mode}`, await onBoard(base, { x: middle - half, y, width: half * 2, height }, pixels / base.width));
}
/** A light on the board of the picture it belongs to, so the two always lie on each other. */
const light = async (entry) => baseOf(entry) && { ...(await onBoard(entry, boxFrom(baseOf(entry)), 0.5)), boxes: baseOf(entry).boxes };

for (const mode of MODES) {
  const entry = await rest(mode);
  if (entry) entries.set(`rest/${mode}`, { ...entry, boxes: REST });
  for (const each of [...entries.values()]) if (each.mode === mode) await roomForGlow(each);
  for (const [key, each] of [...entries]) if (each.mode === mode && lightOn(each.stem)) { const placed = await light(each); if (placed) entries.set(key, placed); else entries.delete(key); }
}

function boxOf(entry) {
  const { x, y, width, height } = entry;
  // Seen from the work on a phone, the sky goes up to y = -880.
  const top = entry.stem === "sky" ? Math.min(y, -900) : y;
  return { x, y: top, width, height: height + y - top };
}
const names = [...new Set([...entries.values()].map(({ stem }) => stem))];
const known = (name) => ["", "-phone"].flatMap((form) => MODES.map((mode) => find(name + form, mode))).find(Boolean);
const zOf = (name) => known(name).z ?? -Infinity;
names.sort((a, b) => zOf(b) - zOf(a));

for (const name of names) {
  const missing = MODES.filter((mode) => !find(name, mode) && !find(`${name}-phone`, mode));
  if (missing.length) console.warn(`${name}: no picture for ${missing.join(" and ")}. The site shows nothing in its place there.`);
}

/** Written at the very end, so whatever goes wrong before leaves the world as it was. */
const files = new Map();
const all = createHash("sha1");
const costs = [];
const places = [];
const blurs = [];
const quote = (name) => (/^\w+$/.test(name) ? name : `'${name}'`);
const literal = (value) => JSON.stringify(value).replace(/"(\w+)":/g, " $1: ").replace(/,(?=[\d\]])/g, ", ").replace(/}$/, " }");

for (const name of names) {
  const settings = settingsOf(name);
  const about = known(name);
  const row = { name, first: about.z === undefined ? doorPart(about) : !(about.shown?.[0] > 0), memory: 0 };
  const shots = {};
  const stand = [];
  for (const mode of MODES) {
    const entry = find(name, mode);
    const composed = find(`${name}-phone`, mode);
    if (!entry && !composed) continue;
    const forms = [];
    if (entry && entry.only !== "phone") forms.push({ form: "wide", entry, box: entry.boxes?.wide ?? boxOf(entry), suffix: "" });
    const upright = composed ?? (entry.only === "wide" ? null : entry);
    if (upright) forms.push({ form: "phone", entry: upright, box: upright.boxes?.phone ?? phoneWindow({ ...upright, ...boxOf(upright) }), suffix: "-phone" });
    if (entry && composed && entry.z !== composed.z) console.warn(`${name}, ${mode}: stands at z ${composed.z} on phones and ${entry.z} elsewhere. It moves as if at ${about.z}.`);
    for (const { form, entry: source, box, suffix } of forms) {
      // Never larger than the master.
      const { width: pixels } = await sharp(source.master).metadata();
      const most = Math.round(pixels * box.width / source.width);
      const widths = [...new Set(settings[form].map((density) => Math.min(most, Math.max(2, Math.round(box.width * density / 2) * 2))))];
      const sizes = [];
      for (const [index, width] of widths.entries()) {
        const file = await make(source, box, width, avif(settings.quality - (index && name !== "rest" ? 8 : 0)));
        files.set(path.join(OUT, mode, `${name}${suffix}-${width}.avif`), file);
        all.update(file);
        sizes.push(file.length / 1024);
        const fallback = await make(source, box, width, webp(settings.quality - (index && name !== "rest" ? 8 : 0)));
        files.set(path.join(OUT, mode, `${name}${suffix}-${width}.webp`), fallback);
        if (!index) row[`${mode}-${form}-webp`] = fallback.length / 1024;
      }
      row[`${mode}-${form}`] = sizes;
      if (form === "phone") row.memory = Math.max(row.memory, widths[0] * widths[0] * box.height / box.width * 4 / 1048576);
      const place = [box.x, box.y, box.width, box.height].map((value) => Math.round(value * 10) / 10);
      (shots[mode] ??= []).push(`${form}: { place: [${place.join(", ")}], widths: [${widths.join(", ")}] }`);
    }
    if (name === "rest" || (row.first && about.z !== undefined && !about.detail && about.only !== "phone") || /^(wall|reveal|room|end)$/.test(name)) stand.push(`${mode}: '${await standIn(entry ?? composed)}'`);
  }
  costs.push(row);
  const [day, night] = MODES.map((mode) => shots[mode] && `{ ${shots[mode].join(", ")} }`);
  const fields = day === night ? [`both: ${day}`] : [day && `day: ${day}`, night && `night: ${night}`];
  if (about.z !== undefined) fields.push(`depth: ${literal({ z: about.z, at: about.at, shown: about.shown ?? undefined, front: about.front || undefined, detail: about.detail || undefined })}`);
  if (doorPart(about)) fields.push("door: true");
  const life = about.life ?? ((about.z !== undefined || lightOn(name)) && Object.keys(LIVES).find((kind) => LIVES[kind].test(name)));
  if (life) fields.push(`life: '${life}'`);
  places.push(`    ${quote(name)}: { ${fields.filter(Boolean).join(", ")} },`);
  if (stand.length) blurs.push(`  ${quote(name)}: { ${stand.join(", ")} },`);
}

/* ── Writing it all ─────────────────────────────────────── */
rmSync(OUT, { recursive: true, force: true });
for (const mode of MODES) mkdirSync(path.join(OUT, mode), { recursive: true });
for (const [name, file] of files) writeFileSync(name, file);
const head = "// Made by scripts/scenery/export.mjs. Don't edit it: run the script again.\n";
const edges = MODES.map((mode) => find("wall", mode)?.edge);
const sides = MODES.map((mode) => find("wall", mode)?.sides).map((given) => (given && !Array.isArray(given[0][0]) ? [given, given] : given));
writeFileSync(path.join(CODE, "pictures.ts"), `${head}import type { PictureSet } from '@/design-system/space/sheets';

export const pictures: PictureSet = {
  folder: '${world}',
  version: '${all.digest("hex").slice(0, 8)}',
${edges.every(Boolean) ? `  edge: { day: '${edges[0]}', night: '${edges[1]}' },\n` : ""}${sides.every(Boolean) ? `  sides: { day: ${JSON.stringify(sides[0])}, night: ${JSON.stringify(sides[1])} },\n` : ""}  files: {
${places.join("\n")}
  },
};
`);
writeFileSync(path.join(CODE, "stand-ins.ts"), `${head}import type { StandIns } from '@/design-system/space/sheets';

/** Pictures as a few blurred pixels (WebP). */
export const standIns: StandIns = {
${blurs.join("\n")}
};
`);

/* ── What it costs ──────────────────────────────────────── */
const kb = (value) => (value === undefined ? "-" : value.toFixed(1)).padStart(6);
let broken = false;
for (const mode of MODES) {
  console.log(`\n${world}, ${mode}`.padEnd(17) + "wide KB (each size)   phone KB   first screen   phone memory MB   webp wide/phone");
  for (const row of costs) if (row[`${mode}-wide`] ?? row[`${mode}-phone`]) console.log(`${row.name.padEnd(16)}${(row[`${mode}-wide`] ?? [undefined]).map(kb).join(" ").padEnd(22)}${(row[`${mode}-phone`] ?? [undefined]).map(kb).join(" ").padEnd(13)}${(row.first ? "yes" : "").padStart(4)}${row.memory.toFixed(1).padStart(16)}${kb(row[`${mode}-wide-webp`]).padStart(14)}${kb(row[`${mode}-phone-webp`])}`);
  for (const [label, { of, ...limits }] of Object.entries(BUDGET)) {
    const total = (form, pick) => costs.filter((row) => of(row) && row[`${mode}-${form}`]).reduce((sum, row) => sum + pick(row[`${mode}-${form}`]), 0);
    console.log(`  ${label}: ` + [["wide", "desktop", (sizes) => sizes[0]], ["wide", "dense desktop", (sizes) => sizes.at(-1)], ["phone", "phone", (sizes) => sizes[0]]].map(([form, screen, pick]) => {
      const cost = total(form, pick);
      const over = cost > limits[form];
      broken ||= over;
      return `${screen} ${cost.toFixed(0)} of ${limits[form]} KB${over ? " OVER BUDGET" : ""}`;
    }).join(", "));
  }
}
console.log(`\nphone memory, decoded: ${costs.filter((row) => row.name !== "rest").reduce((total, row) => total + row.memory, 0).toFixed(0)} MB; stand-ins: ${(blurs.join("").length / 1024).toFixed(1)} KB`);
if (broken) { console.error("\nOver budget. Lower the quality or the size of the most expensive pictures in SETTINGS."); process.exitCode = 1; }
