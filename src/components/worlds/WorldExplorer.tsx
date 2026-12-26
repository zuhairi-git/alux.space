'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Button, Segmented, Toggle } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';
import { prefetchWorld } from '@/worlds/assets';
import { WORLDS, getWorld, resolveAppearance } from '@/worlds/registry';
import { legacyThemeClass } from '@/worlds/store';
import type { AppearancePreference, ResolvedAppearance, WorldDefinition, WorldId } from '@/worlds/types';
import WorldLoader from './WorldLoader';

/*
 * World Explorer — choose the world ALUX is rendered in.
 *
 * The worlds are a ruled list, each row with a strip of its own colours.
 * Beside it is a live preview, not a picture: it is scoped to the previewed
 * world (data-world / data-appearance / theme class), so it renders with that
 * world's real tokens and component styles. Choosing a row (click, tap or
 * arrow keys) previews it; "Enter" travels, also from the row. Escape cancels
 * a travel that is still preparing, then closes.
 *
 * On small screens there is no room to show the preview and "Enter" beside
 * the list, so selecting and travelling are one step: a tap travels, and
 * WorldLayer offers Undo afterwards.
 */

/** Where the Explorer is a one-tap list: narrow, or a phone on its side. */
const COMPACT_QUERY = '(max-width: 899.98px), (max-height: 499.98px)';
const subscribeCompact = (onChange: () => void) => {
  const query = window.matchMedia(COMPACT_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const isCompact = () => window.matchMedia(COMPACT_QUERY).matches;

const APPEARANCES: AppearancePreference[] = ['system', 'light', 'dark'];
const subscribeScheme = (onChange: () => void) => {
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const systemDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

function WorldScope({
  world,
  appearance,
  className = '',
  children,
}: {
  world: WorldId;
  appearance: ResolvedAppearance;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`world-scope theme-${legacyThemeClass({ world, resolved: appearance })} ${className}`}
      data-world={world}
      data-appearance={appearance}
    >
      {children}
    </div>
  );
}

type Translate = (key: string, params?: Record<string, string>) => string;

/** "Inspired by <title>" with the title in bold, in any word order: the
 *  translated sentence is split around the {{title}} placeholder. The title is
 *  an untranslated film name, so it is isolated left-to-right: inside an RTL
 *  sentence "3 Body Problem" would otherwise read "Body Problem 3". */
function InspiredBy({ title, t }: { title: string; t: Translate }) {
  const marker = '\u0000';
  const [before, after = ''] = t('worldExplorer.inspiredBy', { title: marker }).split(marker);
  return (
    <>
      {before}
      <strong className="font-semibold" dir="ltr">
        {title}
      </strong>
      {after}
    </>
  );
}

/** One world in the list: its name, a line about it, and its colours. */
function WorldRowContent({
  definition,
  appearance,
  current,
  preparing,
  t,
}: {
  definition: WorldDefinition;
  appearance: ResolvedAppearance;
  current: boolean;
  preparing: boolean;
  t: Translate;
}) {
  const name = t(definition.nameKey);
  return (
    <>
      <span className="min-w-0 flex-1">
        <span className="block type-h3">{name}</span>
        <span className="block type-ui-meta text-[var(--muted-foreground)]" role={preparing ? 'status' : undefined}>
          {preparing ? (
            t('worldExplorer.preparing', { world: name })
          ) : definition.inspiration ? (
            <InspiredBy title={definition.inspiration} t={t} />
          ) : (
            t(definition.taglineKey)
          )}
        </span>
      </span>
      {current && <span className="shrink-0 type-ui-label">{t('worldExplorer.current')}</span>}
      <WorldScope world={definition.id} appearance={appearance} className="world-swatch">
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </WorldScope>
    </>
  );
}

function StagePreview({ world, appearance, t }: { world: WorldId; appearance: ResolvedAppearance; t: Translate }) {
  return (
    <WorldScope world={world} appearance={appearance} className="world-preview">
      <span className="world-motif" aria-hidden="true" />
      <div className="wp-page" aria-hidden="true">
        <p className="wp-nav">
          <span className="wp-nav__name">Ali Al-Zuhairi</span>
          <span className="wp-nav__item--active">{t('nav.portfolio')}</span>
          <span>{t('nav.blog')}</span>
        </p>
        <p className="wp-headline">{t('worldExplorer.previewHeadline')}</p>
        <div className="wp-actions">
          <span className="ds-btn ds-btn--primary wp-btn">{t('worldExplorer.previewCta')}</span>
          <WorldLoader world={world} size="sm" />
        </div>
        <div className="theme-card-content wp-card">
          <span className="wp-card__label">{t('worldExplorer.previewCard')}</span>
          <span className="wp-meta">{t('worldExplorer.previewMeta')}</span>
        </div>
      </div>
    </WorldScope>
  );
}

export default function WorldExplorer() {
  const {
    world,
    appearance,
    explorerOpen,
    closeExplorer,
    travelTo,
    cancelTravel,
    setAppearance,
    ambient,
    setAmbient,
    transitions,
  } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const prefersDark = useSyncExternalStore(subscribeScheme, systemDark, () => false);

  const compact = useSyncExternalStore(subscribeCompact, isCompact, () => false);

  const [focused, setFocused] = useState<WorldId>(world);
  const panelRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Partial<Record<WorldId, HTMLButtonElement | null>>>({});
  const enterRef = useRef<HTMLButtonElement>(null);

  const preparing = transitions.world.phase === 'preparing' ? transitions.world.target : null;
  const travelling = transitions.world.phase !== 'idle';

  // Reset to the current world each time the Explorer opens, and focus it.
  useEffect(() => {
    if (!explorerOpen) return;
    setFocused(world);
    requestAnimationFrame(() => tileRefs.current[world]?.focus());
    // Only on open: world changes while open close the Explorer anyway.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [explorerOpen]);

  // Scroll lock without layout shift. Layout effect so it is released in
  // the same commit that closes the Explorer inside a world transition.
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

  const enter = useCallback(
    (target: WorldId, origin?: HTMLElement | null) => {
      if (target === world) return;
      void travelTo(target, { origin: origin ?? enterRef.current });
    },
    [travelTo, world],
  );

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (preparing) cancelTravel();
      else closeExplorer();
      return;
    }
    if (event.key !== 'Tab' || !panelRef.current) return;
    const focusables = panelRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]):not([tabindex="-1"]), [href], [tabindex="0"]',
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onTileKeyDown = (event: React.KeyboardEvent, index: number) => {
    const rtl = document.documentElement.dir === 'rtl';
    const forward = rtl ? 'ArrowLeft' : 'ArrowRight';
    const backward = rtl ? 'ArrowRight' : 'ArrowLeft';
    let next = index;
    if (event.key === forward || event.key === 'ArrowDown') next = (index + 1) % WORLDS.length;
    else if (event.key === backward || event.key === 'ArrowUp') next = (index - 1 + WORLDS.length) % WORLDS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = WORLDS.length - 1;
    else if (event.key === 'Enter') {
      event.preventDefault();
      enter(WORLDS[index].id, event.currentTarget as HTMLElement);
      return;
    } else return;
    event.preventDefault();
    const id = WORLDS[next].id;
    setFocused(id);
    prefetchWorld(id);
    tileRefs.current[id]?.focus();
  };

  if (!explorerOpen || typeof document === 'undefined') return null;

  // The compact list has no preview selection: it is always about this world.
  const focusedDef = getWorld(compact ? world : focused);
  const focusedName = t(focusedDef.nameKey);
  const previewAppearance = resolveAppearance(focusedDef.id, appearance, prefersDark);
  const wanted: ResolvedAppearance = appearance === 'system' ? (prefersDark ? 'dark' : 'light') : appearance;
  const unsupported = !focusedDef.appearances.includes(wanted);
  const onlyKey = focusedDef.appearances.length === 1 ? `appearance.${focusedDef.appearances[0]}Only` : null;

  const rowClass =
    'mark-fill flex min-h-18 w-full cursor-pointer items-center gap-x-4 px-5 py-3 text-start focus-visible:-outline-offset-3! focus-visible:outline-current! sm:px-6';

  return createPortal(
    <div className="world-explorer" onKeyDown={onKeyDown}>
      <div className="ds-backdrop absolute inset-0 bg-black/60" onClick={closeExplorer} aria-hidden="true" />
      <div
        ref={panelRef}
        className="world-explorer__panel surface-menu"
        data-compact={compact || undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby="world-explorer-title"
        aria-describedby="world-explorer-subtitle"
      >
        <div className="flex items-start justify-between gap-x-6 px-5 pb-5 pt-4 sm:px-6">
          <div className="min-w-0">
            <h2 id="world-explorer-title" className={compact ? 'type-h3' : 'type-h2'}>
              {t(compact ? 'worldExplorer.chooseTitle' : 'worldExplorer.title')}
            </h2>
            <p id="world-explorer-subtitle" className="mt-1 type-ui-body text-[var(--muted-foreground)]">
              {t(compact ? 'worldExplorer.chooseSubtitle' : 'worldExplorer.subtitle')}
            </p>
          </div>
          {/* eslint-disable-next-line design-system/no-raw-html-elements -- a word that closes, like the one in the search dialog */}
          <button
            type="button"
            onClick={closeExplorer}
            aria-label={t('worldExplorer.close')}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center type-ui-body font-semibold"
          >
            <span className="mark-sweep">{t('close')}</span>
          </button>
        </div>

        {compact ? (
          <ul className="rule-t-strong" aria-label={t('worldExplorer.worldsLabel')}>
            {WORLDS.map((definition, index) => {
              const id = definition.id;
              const isPreparing = preparing === id;
              return (
                <li key={id} className={index > 0 ? 'rule-t' : ''}>
                  {/* eslint-disable-next-line design-system/no-raw-html-elements -- two-line row with a world-scoped swatch; the DS Button cannot host one */}
                  <button
                    ref={(node) => {
                      tileRefs.current[id] = node;
                    }}
                    type="button"
                    className={rowClass}
                    aria-current={id === world || undefined}
                    aria-busy={isPreparing || undefined}
                    // The current world just closes the sheet, and drops a
                    // travel that is still preparing.
                    onClick={(event) =>
                      id === world
                        ? (cancelTravel(), closeExplorer())
                        : void travelTo(id, { origin: event.currentTarget, undoable: true })
                    }
                    onPointerDown={() => prefetchWorld(id)}
                    onFocus={() => prefetchWorld(id)}
                  >
                    <WorldRowContent
                      definition={definition}
                      appearance={resolveAppearance(id, appearance, prefersDark)}
                      current={id === world}
                      preparing={isPreparing}
                      t={t}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] rule-t-strong">
            <div className="grid" role="radiogroup" aria-label={t('worldExplorer.worldsLabel')}>
              {WORLDS.map((definition, index) => {
                const id = definition.id;
                const selected = id === focused;
                return (
                  // eslint-disable-next-line design-system/no-raw-html-elements -- radio row with a world-scoped swatch; the DS Button cannot host one
                  <button
                    key={id}
                    ref={(node) => {
                      tileRefs.current[id] = node;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-busy={preparing === id || undefined}
                    tabIndex={selected ? 0 : -1}
                    className={`${rowClass} ${index > 0 ? 'rule-t' : ''}`}
                    onClick={() => setFocused(id)}
                    onDoubleClick={(event) => enter(id, event.currentTarget)}
                    onKeyDown={(event) => onTileKeyDown(event, index)}
                    onPointerEnter={() => prefetchWorld(id)}
                    onFocus={() => prefetchWorld(id)}
                  >
                    <WorldRowContent
                      definition={definition}
                      appearance={resolveAppearance(id, appearance, prefersDark)}
                      current={id === world}
                      preparing={false}
                      t={t}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col border-s border-[var(--border-strong)]">
              <div
                className="grow"
                key={`${focused}-${previewAppearance}`}
                aria-label={t('worldExplorer.previewLabel', { world: focusedName })}
                role="img"
              >
                <StagePreview world={focused} appearance={previewAppearance} t={t} />
              </div>
              <div className="space-y-4 px-6 py-5 rule-t">
                <p className="type-body-sm">{t(focusedDef.descriptionKey)}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    ref={enterRef}
                    variant="primary"
                    size="lg"
                    disabled={focused === world && !travelling}
                    loading={preparing === focused}
                    onClick={(event) => enter(focused, event.currentTarget)}
                  >
                    {preparing === focused
                      ? t('worldExplorer.preparing', { world: focusedName })
                      : focused === world
                        ? t('worldExplorer.current')
                        : t('worldExplorer.enter', { world: focusedName })}
                  </Button>
                  {preparing && (
                    <Button variant="tertiary" size="lg" onClick={cancelTravel}>
                      {t('loading.dismiss')}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3 rule-t-strong sm:px-6">
          <Segmented
            label={t('appearance.label')}
            options={APPEARANCES.map((mode) => ({ value: mode, label: t(`appearance.${mode}`) }))}
            value={appearance}
            onChange={setAppearance}
            className="self-center!"
          />
          <Toggle
            label={t('worldExplorer.ambient')}
            checked={ambient === 'on'}
            onChange={(on) => setAmbient(on ? 'on' : 'paused')}
            aria-describedby="world-explorer-ambient"
            className="min-h-11"
          />
          <span id="world-explorer-ambient" className="sr-only">
            {t('worldExplorer.ambientDescription')}
          </span>
          {unsupported && onlyKey ? (
            <p className="type-ui-meta text-[var(--muted-foreground)]">
              {`${t(onlyKey, { world: focusedName })} ${t('appearance.unsupportedNote')}`}
            </p>
          ) : (
            !compact && (
              <p className="ms-auto type-ui-meta text-[var(--muted-foreground)]">{t('worldExplorer.hint')}</p>
            )
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
