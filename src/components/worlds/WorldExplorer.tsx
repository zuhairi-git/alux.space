'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Button, Icon } from '@/design-system';
import { BrandLogoGlyph } from '@/components/ui/BrandLogo';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';
import { prefetchWorld } from '@/worlds/assets';
import { WORLDS, getWorld, resolveAppearance } from '@/worlds/registry';
import { legacyThemeClass } from '@/worlds/store';
import type { AppearancePreference, ResolvedAppearance, WorldId } from '@/worlds/types';
import WorldLoader from './WorldLoader';

/*
 * World Explorer — choose the world ALUX is rendered in.
 *
 * The stage is a live preview, not a screenshot: it is scoped to the
 * previewed world (data-world / data-appearance / theme class on the stage
 * element), so it renders with that world's real tokens and component
 * styles. The world tiles sit at the top as a plain, static row: selecting
 * one (click, tap or arrow keys) previews it; "Enter" travels. Arrow keys
 * move between worlds, Enter travels from a tile, Escape cancels a travel
 * that is still preparing, then closes.
 *
 * On small screens there is no room to show the preview and "Enter" beside
 * the tiles, so selecting and travelling are one step: the worlds are a plain
 * list, a tap travels, and WorldLayer offers Undo afterwards.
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
const APPEARANCE_ICON: Record<AppearancePreference, string> = {
  system: 'contrast',
  light: 'light_mode',
  dark: 'dark_mode',
};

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

/** "Inspired by <title>" with the title in bold, in any word order: the
 *  translated sentence is split around the {{title}} placeholder. The title is
 *  an untranslated film name, so it is isolated left-to-right: inside an RTL
 *  sentence "3 Body Problem" would otherwise read "Body Problem 3". */
function InspiredBy({
  title,
  t,
  className = 'world-tile__tagline',
}: {
  title: string;
  t: (key: string, p?: Record<string, string>) => string;
  className?: string;
}) {
  const marker = '\u0000';
  const [before, after = ''] = t('worldExplorer.inspiredBy', { title: marker }).split(marker);
  return (
    <span className={className}>
      {before}
      <strong className="world-tile__film" dir="ltr">
        {title}
      </strong>
      {after}
    </span>
  );
}

function StagePreview({ world, appearance, t }: { world: WorldId; appearance: ResolvedAppearance; t: (key: string, p?: Record<string, string>) => string }) {
  const name = t(getWorld(world).nameKey);
  return (
    <WorldScope world={world} appearance={appearance} className="world-preview">
      <span className="world-motif" aria-hidden="true" />
      <div className="wp-page" aria-hidden="true">
        <div className="wp-nav surface-floating">
          <BrandLogoGlyph className="wp-nav__mark" />
          <span className="wp-nav__item wp-nav__item--active" />
          <span className="wp-nav__item" />
          <span className="wp-nav__item" />
          <span className="wp-nav__spacer" />
          <span className="wp-nav__dot" />
        </div>
        <div className="wp-hero">
          <div className="wp-copy">
            <span className="editorial-kicker wp-kicker">{name}</span>
            <p className="wp-headline">{t('worldExplorer.previewHeadline')}</p>
            <p className="wp-meta">{t('worldExplorer.previewMeta')}</p>
            <div className="wp-actions">
              <span className="ds-btn ds-btn--primary wp-btn">{t('worldExplorer.previewCta')}</span>
              <span className="ds-btn ds-btn--secondary wp-btn-alt">⌘K</span>
            </div>
          </div>
          <div className="wp-card-wrap">
            <div className="theme-card-content wp-card">
              <span className="wp-card__media" />
              <span className="wp-card__label">{t('worldExplorer.previewCard')}</span>
              <span className="wp-line" />
              <span className="wp-line wp-line--short" />
            </div>
            <span className="wp-loader">
              <WorldLoader world={world} size="md" />
            </span>
          </div>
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

  return createPortal(
    <div className="world-explorer" onKeyDown={onKeyDown}>
      <div className="world-explorer__backdrop" onClick={closeExplorer} aria-hidden="true" />
      <div
        ref={panelRef}
        className="world-explorer__panel surface-menu"
        data-compact={compact || undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby="world-explorer-title"
        aria-describedby="world-explorer-subtitle"
      >
        <header className="world-explorer__header">
          <div>
            {!compact && <p className="editorial-kicker">{t('worldExplorer.kicker')}</p>}
            <h2 id="world-explorer-title" className="world-explorer__title">
              {t(compact ? 'worldExplorer.chooseTitle' : 'worldExplorer.title')}
            </h2>
            <p id="world-explorer-subtitle" className="world-explorer__subtitle">
              {t(compact ? 'worldExplorer.chooseSubtitle' : 'worldExplorer.subtitle')}
            </p>
          </div>
          <Button variant="icon" size="sm" onClick={closeExplorer} aria-label={t('worldExplorer.close')}>
            <Icon name="close" size="sm" />
          </Button>
        </header>

        {compact ? (
          <ul className="world-list" aria-label={t('worldExplorer.worldsLabel')}>
            {WORLDS.map((definition) => {
              const id = definition.id;
              const name = t(definition.nameKey);
              const isPreparing = preparing === id;
              return (
                <li key={id}>
                  {/* eslint-disable-next-line design-system/no-raw-html-elements -- two-line row with a world-scoped swatch; the DS Button cannot host one */}
                  <button
                    ref={(node) => {
                      tileRefs.current[id] = node;
                    }}
                    type="button"
                    className="world-row"
                    aria-current={id === world || undefined}
                    aria-busy={isPreparing || undefined}
                    data-preparing={isPreparing || undefined}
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
                    <WorldScope
                      world={id}
                      appearance={resolveAppearance(id, appearance, prefersDark)}
                      className="world-row__swatch"
                    >
                      <span className="world-tile__swatch-ink" aria-hidden="true" />
                    </WorldScope>
                    <span className="world-tile__text">
                      <span className="world-tile__name">{name}</span>
                      {isPreparing ? (
                        <span className="world-tile__tagline" role="status">
                          {t('worldExplorer.preparing', { world: name })}
                        </span>
                      ) : definition.inspiration ? (
                        <InspiredBy title={definition.inspiration} t={t} />
                      ) : (
                        <span className="world-tile__tagline">{t(definition.taglineKey)}</span>
                      )}
                    </span>
                    {id === world && (
                      <span className="world-row__current">
                        <Icon name="check" size="xs" />
                        {t('worldExplorer.current')}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <>
            {/* The worlds come first: a simple, static row to pick from. Each
                tile shows its world's palette as a swatch (scoped to that
                world, so it uses its real tokens); the live preview below
                follows the selection. */}
            <div className="world-explorer__tiles" role="radiogroup" aria-label={t('worldExplorer.worldsLabel')}>
              {WORLDS.map((definition, index) => {
                const id = definition.id;
                const selected = id === focused;
                const tileAppearance = resolveAppearance(id, appearance, prefersDark);
                return (
                  // eslint-disable-next-line design-system/no-raw-html-elements -- radio tile with a world-scoped swatch; the DS Button cannot host a scoped preview
                  <button
                    key={id}
                    ref={(node) => {
                      tileRefs.current[id] = node;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-describedby={id === world ? `world-tile-current-${id}` : undefined}
                    aria-busy={preparing === id || undefined}
                    tabIndex={selected ? 0 : -1}
                    className="world-tile"
                    data-selected={selected || undefined}
                    data-current={id === world || undefined}
                    data-preparing={preparing === id || undefined}
                    onClick={() => setFocused(id)}
                    onDoubleClick={(event) => enter(id, event.currentTarget)}
                    onKeyDown={(event) => onTileKeyDown(event, index)}
                    onPointerEnter={() => prefetchWorld(id)}
                    onFocus={() => prefetchWorld(id)}
                  >
                    <WorldScope world={id} appearance={tileAppearance} className="world-tile__swatch">
                      <span className="world-tile__swatch-ink" aria-hidden="true" />
                    </WorldScope>
                    <span className="world-tile__text">
                      <span className="world-tile__name">{t(definition.nameKey)}</span>
                      {definition.inspiration ? (
                        <InspiredBy title={definition.inspiration} t={t} />
                      ) : (
                        <span className="world-tile__tagline">{t(definition.taglineKey)}</span>
                      )}
                    </span>
                    {id === world && (
                      <span id={`world-tile-current-${id}`} className="world-tile__current">
                        <Icon name="check" size="xs" />
                        <span className="sr-only">{t('worldExplorer.current')}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="world-explorer__body">
              <div className="world-explorer__stage" key={`${focused}-${previewAppearance}`} aria-label={t('worldExplorer.previewLabel', { world: focusedName })} role="img">
                <StagePreview world={focused} appearance={previewAppearance} t={t} />
              </div>

              <div className="world-explorer__details">
                <WorldScope world={focused} appearance={previewAppearance} className="world-explorer__name-scope">
                  <p className="world-explorer__name">{focusedName}</p>
                </WorldScope>
                {focusedDef.inspiration && (
                  <InspiredBy title={focusedDef.inspiration} t={t} className="world-explorer__inspiration" />
                )}
                <p className="world-explorer__tagline">{t(focusedDef.taglineKey)}</p>
                <p className="world-explorer__description">{t(focusedDef.descriptionKey)}</p>
                <div className="world-explorer__supports">
                  <span className="world-explorer__supports-label">{t('appearance.label')}</span>
                  {focusedDef.appearances.map((mode) => (
                    <span key={mode} className="world-explorer__chip">
                      <Icon name={APPEARANCE_ICON[mode]} size="xs" />
                      {t(`appearance.${mode}`)}
                    </span>
                  ))}
                </div>
                <Button
                  ref={enterRef}
                  variant="primary"
                  size="lg"
                  className="world-explorer__enter"
                  disabled={focused === world && !travelling}
                  loading={preparing === focused}
                  onClick={(event) => enter(focused, event.currentTarget)}
                  rightIcon={focused === world ? undefined : <Icon name="arrow_forward" size="sm" className="rtl-mirror" />}
                >
                  {preparing === focused
                    ? t('worldExplorer.preparing', { world: focusedName })
                    : focused === world
                      ? t('worldExplorer.current')
                      : t('worldExplorer.enter', { world: focusedName })}
                </Button>
                {preparing && (
                  <Button variant="tertiary" size="sm" onClick={cancelTravel}>
                    {t('loading.dismiss')}
                  </Button>
                )}
              </div>
            </div>
          </>
        )}

        <footer className="world-explorer__footer">
          <div className="world-explorer__appearance" role="radiogroup" aria-label={t('appearance.label')}>
            <span className="world-explorer__appearance-label" aria-hidden="true">
              {t('appearance.label')}
            </span>
            {APPEARANCES.map((mode) => (
              // eslint-disable-next-line design-system/no-raw-html-elements -- segmented radio control
              <button
                key={mode}
                type="button"
                role="radio"
                aria-checked={appearance === mode}
                className="world-explorer__segment"
                data-selected={appearance === mode || undefined}
                onClick={() => setAppearance(mode)}
              >
                <Icon name={APPEARANCE_ICON[mode]} size="xs" />
                {t(`appearance.${mode}`)}
              </button>
            ))}
          </div>
          {/* eslint-disable-next-line design-system/no-raw-html-elements -- switch role; the DS Toggle renders its own label layout */}
          <button
            type="button"
            role="switch"
            aria-checked={ambient === 'on'}
            aria-describedby="world-explorer-ambient-desc"
            className="world-explorer__ambient"
            onClick={() => setAmbient(ambient === 'on' ? 'paused' : 'on')}
          >
            <span className="world-explorer__ambient-track" aria-hidden="true">
              <span className="world-explorer__ambient-thumb" />
            </span>
            {t('worldExplorer.ambient')}
            <span id="world-explorer-ambient-desc" className="sr-only">
              {t('worldExplorer.ambientDescription')}
            </span>
          </button>
          {unsupported && onlyKey ? (
            <p className="world-explorer__note">
              {`${t(onlyKey, { world: focusedName })} ${t('appearance.unsupportedNote')}`}
            </p>
          ) : (
            !compact && <p className="world-explorer__note">{t('worldExplorer.hint')}</p>
          )}
        </footer>
      </div>
    </div>,
    document.body,
  );
}
