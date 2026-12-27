'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';

const preloadExplorer = () => {
  void import('./worlds/WorldExplorer');
};

/**
 * Day or night: a sun on a dark page, a moon on a light one. A world that
 * exists in one light only has no such switch. The stylesheet picks the icon
 * and the word, so a dark page never offers "Dark" while the script loads.
 */
export function AppearanceSwitch({ labelled = false, className = '' }: { labelled?: boolean; className?: string }) {
  const { definition, resolvedAppearance, setAppearance } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  if (definition.appearances.length < 2) return null;
  const next = resolvedAppearance === 'dark' ? 'light' : 'dark';
  const label = t(next === 'light' ? 'appearance.toggleToLight' : 'appearance.toggleToDark');

  return (
    // eslint-disable-next-line design-system/no-raw-html-elements -- an icon in a line of words, not a button shape
    <button
      type="button"
      className={`site-tool ${className}`}
      onClick={() => setAppearance(next)}
      data-reach-appearance={next}
      // The words on it come first, so that speech control finds it by them.
      aria-label={labelled ? `${t(`appearance.${next}`)}. ${label}` : label}
      title={labelled ? undefined : label}
    >
      <svg viewBox="0 0 24 24" className="when-dark" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18" />
      </svg>
      <svg viewBox="0 0 24 24" className="when-light" aria-hidden="true">
        <path d="M19.5 14.6A8 8 0 1 1 9.4 4.5a6.4 6.4 0 0 0 10.1 10.1z" />
      </svg>
      {labelled && (
        <span>
          <span className="when-light">{t('appearance.dark')}</span>
          <span className="when-dark">{t('appearance.light')}</span>
        </span>
      )}
    </button>
  );
}

/** "World", with the name of the one you are in. Opens the world chooser. */
export function WorldSwitch({ className = '', onOpen }: { className?: string; onOpen?: (trigger: HTMLElement) => void }) {
  const { definition, openExplorer, explorerOpen } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const name = t(definition.nameKey);

  return (
    // eslint-disable-next-line design-system/no-raw-html-elements -- a plain word in a line of words
    <button
      type="button"
      className={`site-link ${className}`}
      onClick={(event) => (onOpen ? onOpen(event.currentTarget) : openExplorer(event.currentTarget))}
      onPointerEnter={preloadExplorer}
      onFocus={preloadExplorer}
      aria-haspopup="dialog"
      aria-expanded={explorerOpen}
      // The words on it come first, so that speech control finds it by them.
      aria-label={`${t('worlds.label')} ${name}. ${t('worldExplorer.open')}`}
    >
      {t('worlds.label')}{' '}
      <span className="site-link__value">{name}</span>
    </button>
  );
}

/** Both together, for places without the header: the design system, the admin portal. */
export default function ThemeSwitch({ showWorld = true }: { showWorld?: boolean }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  return (
    <div className="flex items-center gap-x-4 type-ui-body" role="group" aria-label={t(showWorld ? 'worlds.label' : 'appearance.label')}>
      {showWorld && <WorldSwitch className="px-0!" />}
      <AppearanceSwitch />
    </div>
  );
}
