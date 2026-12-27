'use client';

import React, { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { useOtherDesign } from '@/components/DesignSwitch';
import Segmented from '@/components/ui/Segmented';
import Toggle from '@/components/ui/Toggle';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import Opening from '@/design-system/space/Opening';
import { setMotionPreference, useMotionLevel } from '@/design-system/space/motion';
import { useTranslations } from '@/hooks/useTranslations';
import { prefetchWorld } from '@/worlds/assets';
import { WORLDS, resolveAppearance } from '@/worlds/registry';
import type { AppearancePreference, WorldId } from '@/worlds/types';

/*
 * The wall of doors. Each world is a door in one long wall, with its own light
 * falling on the floor in front of it. Choose one and you walk in: the new
 * world opens from that door (transitions.ts), and WorldLayer offers a way
 * back afterwards.
 *
 * It is a dialog. Every door is a button: Tab, the arrow keys, Home and End
 * go along the wall, Enter goes in. Escape first cancels a journey that is
 * still being prepared, then closes. Styles: explorer.css.
 */

const APPEARANCES: AppearancePreference[] = ['system', 'light', 'dark'];

const subscribeScheme = (onChange: () => void) => {
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

/** The size of each opening, in units of the walls they are cut in. */
const SIZES: Record<WorldId, { width: number; height: number }> = {
  original: { width: 500, height: 638 },
  nebula: { width: 524, height: 682 },
  multiverse: { width: 566, height: 706 },
  trisolaris: { width: 576, height: 576 },
};

type Translate = (key: string, params?: Record<string, string>) => string;

/** "Inspired by <title>", in any word order. The title is an untranslated name
 *  that reads from left to right, also inside an Arabic sentence. */
function InspiredBy({ title, t }: { title: string; t: Translate }) {
  const marker = '\u0000';
  const [before, after = ''] = t('worldExplorer.inspiredBy', { title: marker }).split(marker);
  return (
    <span className="world-door__source">
      {before}
      <bdi dir="ltr">{title}</bdi>
      {after}
    </span>
  );
}

export default function WorldExplorer() {
  const { world, appearance, explorerOpen, closeExplorer, travelTo, cancelTravel, setAppearance, transitions } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const prefersDark = useSyncExternalStore(subscribeScheme, systemDark, () => false);
  const moving = useMotionLevel() !== 'still';
  const { available: otherDesign, showPrevious } = useOtherDesign();

  const [focused, setFocused] = useState<WorldId>(world);
  const wall = useRef<HTMLDivElement>(null);
  const doors = useRef<Partial<Record<WorldId, HTMLButtonElement | null>>>({});
  const preparing = transitions.world.phase === 'preparing' ? transitions.world.target : null;

  // You start at the door you came in by.
  useEffect(() => {
    if (!explorerOpen) return;
    setFocused(world);
    const frame = requestAnimationFrame(() => doors.current[world]?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
    // Only on opening: another world closes the wall anyway.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [explorerOpen]);

  // The page behind holds still. A layout effect, so it is let go in the same
  // commit that closes the wall inside a world transition.
  useLayoutEffect(() => {
    if (!explorerOpen) return;
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    const previous = { overflow: root.style.overflow, padding: root.style.paddingInlineEnd };
    root.style.overflow = 'hidden';
    if (gap > 0) root.style.paddingInlineEnd = `${gap}px`;
    return () => {
      root.style.overflow = previous.overflow;
      root.style.paddingInlineEnd = previous.padding;
    };
  }, [explorerOpen]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (preparing) cancelTravel();
      else closeExplorer();
      return;
    }
    if (event.key !== 'Tab' || !wall.current) return;
    const stops = Array.from(wall.current.querySelectorAll<HTMLElement>('button:not([disabled])')).filter((stop) => stop.tabIndex >= 0);
    const [first, last] = [stops[0], stops[stops.length - 1]];
    if (document.activeElement !== (event.shiftKey ? first : last)) return;
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  };

  const onDoorKeyDown = (event: React.KeyboardEvent, index: number) => {
    const rtl = document.documentElement.dir === 'rtl';
    const last = WORLDS.length - 1;
    const moves: Record<string, number> = {
      [rtl ? 'ArrowLeft' : 'ArrowRight']: index === last ? 0 : index + 1,
      [rtl ? 'ArrowRight' : 'ArrowLeft']: index === 0 ? last : index - 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    doors.current[WORLDS[next].id]?.focus();
  };

  if (!explorerOpen || typeof document === 'undefined') return null;

  const wanted = appearance === 'system' ? (prefersDark ? 'dark' : 'light') : appearance;
  const shown = WORLDS.find(({ id }) => id === focused) ?? WORLDS[0];
  const only = shown.appearances.includes(wanted) ? null : t(`appearance.${shown.appearances[0]}Only`, { world: t(shown.nameKey) });

  return createPortal(
    <div
      ref={wall}
      className="world-wall"
      role="dialog"
      aria-modal="true"
      aria-labelledby="world-wall-title"
      aria-describedby="world-wall-line"
      onKeyDown={onKeyDown}
    >
      <div className="world-wall__inner">
        <div className="world-wall__head">
          <div>
            <h2 id="world-wall-title" className="type-h1">
              {t('worldExplorer.title')}
            </h2>
            <p id="world-wall-line" className="type-lead">
              {t('worldExplorer.subtitle')}
            </p>
          </div>
          {otherDesign && (
            <div className="world-wall__design">
              <Segmented
                label={t('designSwitch.label')}
                options={(['classic', 'new'] as const).map((design) => ({ value: design, label: t(`designSwitch.${design}`) }))}
                value="new"
                onChange={(design) => design === 'classic' && showPrevious()}
              />
            </div>
          )}
          {/* eslint-disable-next-line design-system/no-raw-html-elements -- two lines that cross, as in the header */}
          <button type="button" className="site-tool world-wall__close" onClick={closeExplorer} aria-label={t('worldExplorer.close')}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>

        <ul className="world-wall__doors" aria-label={t('worldExplorer.worldsLabel')} data-chosen={preparing ?? undefined}>
          {WORLDS.map((definition, index) => {
            const { id, inspiration } = definition;
            const current = id === world;
            const name = t(definition.nameKey);
            const light = resolveAppearance(id, appearance, prefersDark);
            return (
              <li key={id}>
                {/* eslint-disable-next-line design-system/no-raw-html-elements -- a door with its name under it */}
                <button
                  ref={(node) => {
                    doors.current[id] = node;
                  }}
                  type="button"
                  className="world-door"
                  style={{ '--w': SIZES[id].width, '--h': SIZES[id].height } as CSSProperties}
                  data-chosen={preparing === id || undefined}
                  data-reach-world={id}
                  aria-current={current || undefined}
                  aria-busy={preparing === id || undefined}
                  // The world you are in is behind you: its door just closes the wall.
                  onClick={(event) => {
                    if (!current) {
                      const door = event.currentTarget.querySelector<HTMLElement>('.lit-door');
                      void travelTo(id, { origin: door ?? event.currentTarget, undoable: true });
                      return;
                    }
                    cancelTravel();
                    closeExplorer();
                  }}
                  onKeyDown={(event) => onDoorKeyDown(event, index)}
                  onPointerEnter={() => prefetchWorld(id)}
                  onFocus={() => {
                    setFocused(id);
                    prefetchWorld(id);
                  }}
                >
                  <span className="lit-door" data-world={id} data-appearance={light}>
                    <Opening world={id} />
                  </span>
                  <span className="world-door__words">
                    <span className="world-door__name">{name}</span>
                    <span className="world-door__line" role={preparing === id ? 'status' : undefined}>
                      {t(preparing === id ? 'worldExplorer.preparing' : definition.taglineKey, { world: name })}
                    </span>
                    {inspiration && <InspiredBy title={inspiration} t={t} />}
                    {current && <span className="world-door__here">{t('worldExplorer.current')}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="world-wall__foot">
          <Segmented
            label={t('appearance.label')}
            options={APPEARANCES.map((mode) => ({ value: mode, label: t(`appearance.${mode}`) }))}
            value={appearance}
            onChange={setAppearance}
          />
          <Toggle label={t('motion.label')} checked={moving} onChange={setMotionPreference} className="min-h-11" />
          <p className="type-ui-meta">
            {only && `${only} ${t('appearance.unsupportedNote')}`}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
