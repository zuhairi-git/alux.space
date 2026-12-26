'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';

const preloadExplorer = () => {
  void import('./worlds/WorldExplorer');
};

const WORD = 'inline-flex min-h-11 cursor-pointer items-center whitespace-nowrap';

/**
 * The theme, as two plain words: the appearance to switch to ("Dark" on a light
 * page), and "World" with the name of the current one, which opens the World
 * Explorer. A world that exists in one appearance only has no first word.
 * `showWorld={false}` leaves only the appearance.
 */
export default function ThemeSwitch({ showWorld = true }: { showWorld?: boolean }) {
  const { definition, resolvedAppearance, setAppearance, openExplorer, explorerOpen } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);

  const worldName = t(definition.nameKey);
  const next = resolvedAppearance === 'dark' ? 'light' : 'dark';
  const explorerLabel = `${t('worlds.label')}: ${worldName}. ${t('worldExplorer.open')}`;

  return (
    <div
      className="flex items-center gap-x-5 type-ui-body xl:gap-x-7"
      role="group"
      aria-label={t(showWorld ? 'worlds.label' : 'appearance.label')}
    >
      {definition.appearances.length > 1 && (
        // eslint-disable-next-line design-system/no-raw-html-elements -- a plain word, not a button shape
        <button
          type="button"
          className={WORD}
          onClick={() => setAppearance(next)}
          aria-label={`${t(`appearance.${next}`)}. ${t(next === 'light' ? 'appearance.toggleToLight' : 'appearance.toggleToDark')}`}
        >
          {/* Both words are in the page and CSS shows the right one, so a dark
              page never offers "Dark" while the script is still loading. */}
          <span className="mark-sweep in-data-[appearance=dark]:hidden">{t('appearance.dark')}</span>
          <span className="mark-sweep hidden in-data-[appearance=dark]:inline">{t('appearance.light')}</span>
        </button>
      )}
      {showWorld && (
        // eslint-disable-next-line design-system/no-raw-html-elements -- a plain word, not a button shape
        <button
          type="button"
          className={WORD}
          onClick={(event) => openExplorer(event.currentTarget)}
          onPointerEnter={preloadExplorer}
          onFocus={preloadExplorer}
          aria-haspopup="dialog"
          aria-expanded={explorerOpen}
          aria-label={explorerLabel}
        >
          <span className="mark-sweep">{t('worlds.label')}</span>{' '}
          <span className="ms-1.5 hidden text-[var(--muted-foreground)] xl:inline">{worldName}</span>
        </button>
      )}
    </div>
  );
}
