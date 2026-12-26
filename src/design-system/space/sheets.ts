import { pictureSets } from '@/scenery/pictures';
import type { WorldId } from '@/worlds/types';
import type { LayerDepth } from './camera';

/**
 * The pictures of the worlds as plain HTML. Every place for a picture is an empty element
 * that this file fills, so a picture can be there before the page is awake, and React
 * never waits for one. Only files of the world and the light in use are ever requested.
 */
export type Light = 'day' | 'night';
/** In units of the board the picture was made for. */
export type Place = readonly [x: number, y: number, width: number, height: number];
type Form = { place: Place; widths: readonly number[] };
/** One picture in one light. Upright phones get their own composition; some pictures are only for one of the two. */
export type Shot = { wide?: Form; phone?: Form };
/** How a picture lives: drifts like dust, pulses like a lamp, swells like light, sways like cloth. */
export type Life = 'drift' | 'pulse' | 'swell' | 'sway';
export type PictureFile = {
  /** `both` when day and night have the same place and sizes. A light can be missing. */
  both?: Shot; day?: Shot; night?: Shot;
  /** Where it stands in the landscape. */
  depth?: LayerDepth & { front?: boolean; detail?: boolean };
  /** It lies on the board of the door. */
  door?: boolean;
  life?: Life;
};
export type PictureSet = {
  folder: WorldId;
  /** Changes with the pictures, so a browser never mixes old ones with new ones. */
  version: string;
  /** The flat colour the wall's picture ends on. */
  edge?: Readonly<Record<Light, string>>;
  /** How that colour changes on its way down, left and right: heights on the board of the door. */
  sides?: Readonly<Record<Light, readonly (readonly (readonly [y: number, colour: string])[])[]>>;
  files: Readonly<Record<string, PictureFile>>;
};
export type StandIns = Readonly<Record<string, Partial<Record<Light, string>>>>;

/** Upright phones. space.css repeats this condition. */
export const PHONE = '(max-width: 699px) and (max-aspect-ratio: 7/10)';

/** How many pixels a unit of the board takes: a length for wide screens and one for phones. */
type Unit = readonly [wide: string, phone: string];
/**
 * The boards a picture can have its place on; space.css lays them out. scene: 1600 × 1000,
 * filling the window. door: 800 × 850.
 */
export const UNITS = { scene: ['max(.1vh, .056vw)', '.057vh'], door: ['.755px', 'min(.5px, .11vw)'] } as const satisfies Record<string, Unit>;
export type Board = keyof typeof UNITS;

export const shotOf = (world: WorldId, name: string, light: Light) => {
  const file = pictureSets[world].files[name];
  return file?.both ?? file?.[light];
};
/** The light appearance is day, the dark one night. */
export const lightOf = (appearance: string | undefined): Light => (appearance === 'dark' ? 'night' : 'day');

/**
 * The HTML of one picture. The first script of the page is made from the source of this
 * function (see `early`), so it may only use what it is given.
 * Every AVIF has a WebP of the same name and size beside it: one host of the site can only
 * show WebP.
 */
export function sheet(folder: string, version: string, name: string, light: string, { wide, phone }: Shot, unit: Unit | null, phones: string, more = '') {
  const files = (form: Form | undefined, suffix: string, type: string) => !form ? "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" : form.widths.map((width) => `/scenery/${folder}/${light}/${name}${suffix}-${width}.${type}?v=${version} ${width}w`).join(", ");
  const sizes = (form: Form | undefined, at: number) => (unit && form ? `calc(${form.place[2]} * ${unit[at]})` : "auto, 100vw");
  const spot = (at: Place, prefix: string) => at.map((value, side) => `--${prefix}${"xywh"[side]}:${value}`).join(";");
  return `<picture class="sheet" data-key="${folder}/${light}/${name}"${wide && phone ? "" : ` data-only="${wide ? "wide" : "phone"}"`}${unit ? ` data-placed style="${spot((wide ?? phone)!.place, "")};${spot((phone ?? wide)!.place, "p")}"` : ""}><source media="${phones}" type="image/avif" srcset="${files(phone, "-phone", "avif")}" sizes="${sizes(phone, 1)}"><source media="${phones}" type="image/webp" srcset="${files(phone, "-phone", "webp")}" sizes="${sizes(phone, 1)}"><source type="image/avif" srcset="${files(wide, "", "avif")}" sizes="${sizes(wide, 0)}"><source type="image/webp" srcset="${files(wide, "", "webp")}" sizes="${sizes(wide, 0)}"><img alt="" decoding="async" draggable="false" ${more} src="${files(wide, "", "webp").split(" ")[0]}"></picture>`;
}

type Wanted = { world: WorldId; name: string; light: Light; board?: Board };
const keyOf = ({ world, light, name }: Wanted) => `${world}/${light}/${name}`;

export function sheetOf({ world, name, light, board }: Wanted, more?: string) {
  const shot = shotOf(world, name, light);
  return shot ? sheet(world, pictureSets[world].version, name, light, shot, board ? UNITS[board] : null, PHONE, more) : '';
}

/** Loaded before they were needed, and not on the page yet. */
const ready = new Map<string, HTMLElement>();
/** Everything that has been on the page: the browser still has it, so it needn't fade in again. */
const known = new Set<string>();
/** Being followed until it has arrived. */
const watched = new WeakSet<HTMLElement>();
const FADE = 700;

function make(wanted: Wanted, more?: string) {
  const box = document.createElement('div');
  box.innerHTML = sheetOf(wanted, more);
  return box.firstElementChild as HTMLElement | null;
}

/** Resolves when the picture can be shown without a hitch, or never if it can't be loaded. */
function decoded(element: HTMLElement) {
  const image = element.querySelector('img')!;
  return new Promise<void>((resolve) => {
    const loaded = () => { image.decode().catch(() => {}).then(() => resolve()); };
    if (image.complete && image.naturalWidth) loaded(); else image.addEventListener('load', loaded, { once: true });
  });
}

/** Shows a picture in its place. What was there before stays until the new one covers it. */
export function show(host: HTMLElement, wanted: Wanted, { lazy = false, standIn }: { lazy?: boolean; standIn?: string } = {}) {
  const key = keyOf(wanted);
  const sheets = () => Array.from(host.children).filter((child): child is HTMLElement => child.classList.contains('sheet'));
  const last = sheets().at(-1);
  if (last?.dataset.key === key && last.dataset.stage !== 'gone') {
    // Put there by the first script of the page, perhaps still on its way.
    if (!watched.has(last)) settle(last);
    blur(last);
    return;
  }
  const early = ready.get(key);
  const element = sheets().find((each) => each.dataset.key === key) ?? early ?? make(wanted, lazy ? 'loading=lazy' : '');
  ready.delete(key);
  if (!element) {
    // This light has no such picture: the last one goes.
    sheets().forEach((each) => { each.dataset.stage = 'gone'; window.setTimeout(() => { if (each.dataset.stage === 'gone') each.remove(); }, FADE); });
    return;
  }
  if (!last && (known.has(key) || early?.querySelector('img')!.complete)) {
    element.dataset.stage = 'here';
    element.querySelector('img')!.decoding = 'sync';
  } else {
    element.dataset.stage = 'waiting';
    blur(element);
  }
  host.append(element);
  settle(element);

  function blur({ dataset, style }: HTMLElement) {
    if (standIn && dataset.stage === "waiting") style.backgroundImage = `url(data:image/webp;base64,${standIn})`;
  }
  function settle(arriving: HTMLElement) {
    watched.add(arriving);
    decoded(arriving).then(() => {
      known.add(key);
      if (arriving.dataset.stage !== 'here') arriving.dataset.stage = 'in';
      window.setTimeout(() => {
        if (sheets().at(-1) !== arriving) return;
        arriving.dataset.stage = 'here';
        arriving.style.backgroundImage = '';
        sheets().slice(0, -1).forEach((each) => each.remove());
      }, FADE);
    });
  }
}

/* ── Getting pictures before they are needed ── */

/** Whatever shows pictures says which ones it would need right now in another world. */
type Needs = (world: WorldId) => Omit<Wanted, 'world' | 'light'>[];
const needs = new Set<Needs>();
export function need(what: Needs) {
  needs.add(what);
  return () => { needs.delete(what); };
}

/**
 * Loads and decodes what is on the screen for another world or another light. Await it
 * before the change and there is nothing to wait for afterwards.
 */
export function prepare(world: WorldId, light: Light, patience = 4000) {
  const wanted = Array.from(needs).flatMap((what) => what(world)).map((each) => ({ ...each, world, light }));
  const keep = new Set(wanted.map(keyOf));
  ready.forEach((_, key) => { if (!keep.has(key)) ready.delete(key); });
  const all = wanted.map((each) => {
    const key = keyOf(each);
    const element = ready.get(key) ?? make(each);
    if (!element) return null;
    ready.set(key, element);
    return decoded(element);
  });
  return Promise.race([Promise.all(all), new Promise((resolve) => { window.setTimeout(resolve, patience); })]).then(() => {});
}
