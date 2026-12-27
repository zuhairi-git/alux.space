'use client';

import React, { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { useOtherDesign } from '@/components/DesignSwitch';
import Segmented from '@/components/ui/Segmented';
import Toggle from '@/components/ui/Toggle';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { setMotionPreference, useMotionLevel } from '@/design-system/space/motion';
import { useTranslations } from '@/hooks/useTranslations';
import { prefetchWorld } from '@/worlds/assets';
import { WORLDS, resolveAppearance } from '@/worlds/registry';
import type { AppearancePreference, WorldId } from '@/worlds/types';
import CornerSlider from './CornerSlider';
import WorldChoice, { pictureOf } from './WorldChoice';

/*
 * The four worlds to choose from: each shows its idea on its own colour, with its name and one
 * line. The new world opens from the picture you chose (transitions.ts), and WorldLayer offers
 * a way back afterwards.
 *
 * It is a dialog. Every world is a button: Tab, the arrow keys, Home and End go from one to the
 * next, Enter goes in. Escape first cancels a journey that is still being prepared, then
 * closes. The Back button closes it too. Styles: explorer.css.
 */

const APPEARANCES: AppearancePreference[] = ['system', 'light', 'dark'];

const subscribeScheme = (onChange: () => void) => {
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

export default function WorldExplorer() {
  const { world, appearance, explorerOpen, closeExplorer, travelTo, cancelTravel, setAppearance, transitions } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const prefersDark = useSyncExternalStore(subscribeScheme, systemDark, () => false);
  const moving = useMotionLevel() !== 'still';
  const { available: otherDesign, showPrevious } = useOtherDesign();
  const pathname = usePathname();

  const [focused, setFocused] = useState<WorldId>(world);
  const openedAt = useRef(pathname);
  const dialog = useRef<HTMLDivElement>(null);
  const choices = useRef<Partial<Record<WorldId, HTMLButtonElement | null>>>({});
  const preparing = transitions.world.phase === 'preparing' ? transitions.world.target : null;

  // You start at the world you are in.
  useEffect(() => {
    if (!explorerOpen) return;
    setFocused(world);
    const frame = requestAnimationFrame(() => choices.current[world]?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(frame);
    // Only on opening: another world closes this anyway.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [explorerOpen]);

  // The page behind holds still. A layout effect, so it is let go in the same
  // commit that closes this inside a world transition.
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

  // Back goes to another page, and this belongs to the page it was opened on.
  useEffect(() => {
    if (pathname !== openedAt.current) closeExplorer();
  }, [pathname, closeExplorer]);

  // On the document: after a click beside the buttons the focus is on the page, not in here.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (preparing) cancelTravel();
        else closeExplorer();
        return;
      }
      // The search (CommandMenu.tsx, on the window) would open under this and take the focus.
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (event.key !== 'Tab' || !dialog.current) return;
      const stops = Array.from(dialog.current.querySelectorAll<HTMLElement>('button:not([disabled]), input')).filter((stop) => stop.tabIndex >= 0);
      const [first, last] = [stops[0], stops[stops.length - 1]];
      const active = document.activeElement;
      if (dialog.current.contains(active) && active !== (event.shiftKey ? first : last)) return;
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [preparing, cancelTravel, closeExplorer]);

  const onChoiceKeyDown = (event: React.KeyboardEvent, index: number) => {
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
    choices.current[WORLDS[next].id]?.focus();
  };

  if (!explorerOpen || typeof document === 'undefined') return null;

  const wanted = appearance === 'system' ? (prefersDark ? 'dark' : 'light') : appearance;
  const shown = WORLDS.find(({ id }) => id === focused) ?? WORLDS[0];
  const only = shown.appearances.includes(wanted) ? null : t(`appearance.${shown.appearances[0]}Only`, { world: t(shown.nameKey) });

  return createPortal(
    <div
      ref={dialog}
      className="world-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="world-dialog-title"
      aria-describedby="world-dialog-line"
    >
      <div className="world-dialog__inner">
        <div className="world-dialog__head">
          <div>
            <h2 id="world-dialog-title" className="type-h1">
              {t('worldExplorer.title')}
            </h2>
            <p id="world-dialog-line" className="type-lead">
              {t('worldExplorer.subtitle')}
            </p>
          </div>
          {otherDesign && (
            <div className="world-dialog__design">
              <Segmented
                label={t('designSwitch.label')}
                options={(['classic', 'new'] as const).map((design) => ({ value: design, label: t(`designSwitch.${design}`) }))}
                value="new"
                onChange={(design) => design === 'classic' && showPrevious()}
              />
            </div>
          )}
          {/* eslint-disable-next-line design-system/no-raw-html-elements -- two lines that cross, as in the header */}
          <button type="button" className="site-tool world-dialog__close" onClick={closeExplorer} aria-label={t('worldExplorer.close')}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>

        <ul className="world-choices" aria-label={t('worldExplorer.worldsLabel')} data-chosen={preparing ?? undefined}>
          {WORLDS.map(({ id, nameKey, taglineKey }, index) => {
            const current = id === world;
            const name = t(nameKey);
            return (
              <li key={id}>
                <WorldChoice
                  ref={(node) => {
                    choices.current[id] = node;
                  }}
                  world={id}
                  appearance={resolveAppearance(id, appearance, prefersDark)}
                  name={name}
                  line={t(preparing === id ? 'worldExplorer.preparing' : taglineKey, { world: name })}
                  here={current ? t('worldExplorer.current') : undefined}
                  data-chosen={preparing === id || undefined}
                  aria-busy={preparing === id || undefined}
                  onClick={(event) => {
                    if (!current) {
                      void travelTo(id, { origin: pictureOf(event.currentTarget), undoable: true });
                      return;
                    }
                    // You are there already: this only closes the dialog.
                    cancelTravel();
                    closeExplorer();
                  }}
                  onKeyDown={(event) => onChoiceKeyDown(event, index)}
                  onPointerEnter={() => prefetchWorld(id)}
                  onFocus={() => {
                    setFocused(id);
                    prefetchWorld(id);
                  }}
                />
              </li>
            );
          })}
        </ul>

        <div className="world-dialog__foot">
          <Segmented
            label={t('appearance.label')}
            options={APPEARANCES.map((mode) => ({ value: mode, label: t(`appearance.${mode}`) }))}
            value={appearance}
            onChange={setAppearance}
          />
          <Toggle label={t('motion.label')} checked={moving} onChange={setMotionPreference} className="min-h-11" />
          <CornerSlider />
          <p className="type-ui-meta">
            {only && `${only} ${t('appearance.unsupportedNote')}`}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
