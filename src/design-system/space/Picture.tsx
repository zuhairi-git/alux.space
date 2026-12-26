'use client';

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react';
import { useWorld } from '@/context/WorldContext';
import { fetchStandIns, loadedStandIns } from '@/scenery';
import { drawings } from '@/scenery/drawn';
import { pictureSets } from '@/scenery/pictures';
import { DEFAULT_WORLD } from '@/worlds/registry';
import type { WorldId } from '@/worlds/types';
import { lightOf, need, PHONE, prepare, sheet, sheetOf, shotOf, show, UNITS, type Board, type Light, type Place } from './sheets';
import './space.css';

const onServer = typeof window === 'undefined';
const useBrowserLayoutEffect = onServer ? useEffect : useLayoutEffect;
const never = () => () => {};
/** False in the exported page and while it wakes up: the world isn't known yet, and a guess would download the wrong files. */
export const useAwake = () => useSyncExternalStore(never, () => true, () => false);

/** HTML that only the exported page has. In the browser it is always the same object, so React never writes over what has been put there since. */
const nothing = { __html: '' };
export const exported = (html: () => string) => (onServer ? { __html: html() } : nothing);

/** Visitors without JavaScript see the default world, by day. */
const plain = { world: DEFAULT_WORLD, light: 'day' } as const;

/**
 * The place of one picture, in the light of the moment. `board` says which board its
 * coordinates belong to; without one the picture fills the box it is in. Places that are
 * not active stand empty: the walls of all worlds are in the page.
 */
export function Plate({ world, name, board, lazy = false, active = true }: { world: WorldId; name: string; board?: Board; lazy?: boolean; active?: boolean }) {
  const { resolvedAppearance } = useWorld();
  const awake = useAwake();
  const host = useRef<HTMLSpanElement>(null);
  const file = pictureSets[world].files[name];
  useBrowserLayoutEffect(() => {
    if (!awake || !host.current) return;
    if (!active) {
      host.current.replaceChildren();
      return;
    }
    const light = lightOf(resolvedAppearance);
    show(host.current, { world, name, light, board }, { lazy, standIn: loadedStandIns(world)?.[name]?.[light] });
  });
  const inside = exported(() => (world === plain.world ? `<noscript>${sheetOf({ ...plain, name, board }, 'loading=lazy')}</noscript>` : ''));
  return <span ref={host} className="plate" data-plate={name} data-life={file?.life} suppressHydrationWarning dangerouslySetInnerHTML={inside} />;
}

export const onScreen = (element?: Element | null) => {
  const box = element?.getBoundingClientRect();
  return Boolean(box && box.width && box.bottom > 0 && box.top < window.innerHeight);
};
const shape = ([, , width, height]: Place) => `${width} / ${height}`;

/**
 * A picture of the current world outside a scene: "end" (the closing shot), "room", "mark",
 * "rest" and the like. It fills the box `className` gives it, or keeps the picture's own
 * shape, and loads when you come near. --picture-at says which part shows when the box has
 * another shape. A light that belongs to it lies on top. A world that has no pictures yet
 * shows its drawing; one without either has no box. Always decorative.
 */
export default function Picture({ name, className = '' }: { name: string; className?: string }) {
  const { world } = useWorld();
  const root = useRef<HTMLSpanElement>(null);
  const file = pictureSets[world].files[name];
  const Drawing = file ? undefined : drawings[world].pictures[name];
  const board = file?.door ? 'door' : undefined;
  useEffect(() => need((next) => (onScreen(root.current) && pictureSets[next].files[name] ? [{ name, board }] : [])), [name, board]);
  useEffect(() => {
    if (file) void fetchStandIns(world);
  }, [file, world]);
  const worlds = (Object.keys(pictureSets) as WorldId[]).filter((each) => pictureSets[each].files[name] ?? drawings[each].pictures[name]);
  const { wide, phone = wide } = shotOf(world, name, 'day') ?? shotOf(world, name, 'night') ?? {};
  const glow = file && pictureSets[world].files[`${name}-light`] && `${name}-light`;
  return (
    <span
      ref={root}
      data-picture={name}
      data-worlds={worlds.join(' ')}
      className={`picture ${className}`}
      aria-hidden="true"
      style={!board && phone ? ({ '--shape': shape((wide ?? phone).place), '--phone-shape': shape(phone.place) } as CSSProperties) : undefined}
    >
      {file && <Plate key={world} world={world} name={name} board={board} lazy={!board} />}
      {glow && <Plate key={`${world}-light`} world={world} name={glow} lazy />}
      {Drawing && (
        <span className="drawn" data-drawn={world}>
          <Drawing />
        </span>
      )}
    </span>
  );
}

/* Whoever reaches for the light switch or another world gets those pictures a moment early.
   A control says where it leads: data-reach-appearance="light|dark" or data-reach-world="<id>". */
if (!onServer) {
  const reach = ({ target }: Event) => {
    const near = target instanceof Element ? target.closest<HTMLElement>('[data-reach-appearance], [data-reach-world]') : null;
    if (!near) return;
    const { world, appearance } = document.documentElement.dataset;
    const next = (near.dataset.reachWorld ?? world) as WorldId;
    const light: Light = lightOf(near.dataset.reachAppearance ?? appearance);
    if (pictureSets[next] && (next !== world || light !== lightOf(appearance))) void prepare(next, light);
  };
  for (const type of ['pointerover', 'pointerdown', 'focusin']) document.addEventListener(type, reach, { passive: true });
}

/* ── The very first screen ─────────────────────────────── */

/**
 * A script that stands in the exported page, right behind the walls. It fills their places
 * as soon as the stylesheet is there, long before the page is awake, for whatever world and
 * light are saved, and asks for the first pictures of the landscape.
 */
export function early(parts: readonly string[], landscape: boolean) {
  const worlds = Object.fromEntries(
    Object.entries(pictureSets)
      .filter(([, { files }]) => Object.keys(files).length)
      .map(([world, { version, files }]) => [
        world,
        {
          version,
          walls: parts.filter((part) => files[part]).map((part) => [part, files[part]] as const),
          far: landscape ? Object.entries(files).filter(([, { depth }]) => depth && !(depth.shown && depth.shown[0] > 0)) : [],
        },
      ]),
  );
  if (!Object.keys(worlds).length) return '';
  const run = (sheets: typeof worlds, html: typeof sheet, units: typeof UNITS, phones: string) => {
    const root = document.documentElement;
    const world = root.dataset.world || '';
    const light = root.dataset.appearance === 'dark' ? 'night' : 'day';
    const set = sheets[world];
    const upright = matchMedia(phones).matches;
    if (!set) return;
    for (const [name, file] of set.walls) {
      const shot = file.both ?? file[light];
      if (shot)
        document.querySelectorAll<HTMLElement>(`[data-wall="${world}"] [data-plate="${name}"]`).forEach((place) => {
          if (place.querySelector('picture')) return;
          place.innerHTML = html(world, set.version, name, light, shot, units.door, phones);
          const element = place.firstElementChild as HTMLElement;
          const image = element.querySelector('img')!;
          element.dataset.stage = 'waiting';
          image.onload = () =>
            image.decode().then(() => {
              if (element.dataset.stage === 'waiting') element.dataset.stage = 'in';
            });
        });
    }
    for (const [name, file] of set.far) {
      const shot = file.both ?? file[light];
      if (!shot?.[upright ? 'phone' : 'wide']) continue;
      const holder = document.createElement('div');
      holder.innerHTML = html(world, set.version, name, light, shot, units.scene, phones);
      const source = holder.querySelectorAll('source')[upright ? 0 : 2];
      const link = document.createElement('link');
      Object.assign(link, { rel: 'preload', as: 'image', type: 'image/avif', imageSrcset: source.srcset, imageSizes: source.sizes });
      document.head.append(link);
    }
  };
  return `(${run.toString()})(${JSON.stringify(worlds)},${sheet.toString()},${JSON.stringify(UNITS)},${JSON.stringify(PHONE)})`;
}
