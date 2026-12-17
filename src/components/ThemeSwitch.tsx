'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';
import Tooltip from './ui/Tooltip';
import Icon from '@/components/ui/Icon';

const preloadExplorer = () => {
  void import('./worlds/WorldExplorer');
};

/**
 * World & appearance control in the navigation.
 *
 * Two parts: a quick light/dark toggle for the current world (disabled,
 * with the reason in its tooltip, when the world exists in one appearance
 * only — Nebula), and the world orb, which opens the World Explorer.
 * `showWorld={false}` leaves only the toggle, for menus that show the world
 * as its own labelled row (WorldMenuRow).
 * Kept at this path so existing imports keep working.
 */
export default function ThemeSwitch({ showWorld = true }: { showWorld?: boolean }) {
  const { definition, resolvedAppearance, setAppearance, openExplorer, explorerOpen } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);

  const worldName = t(definition.nameKey);
  const canToggle = definition.appearances.length > 1;
  const next = resolvedAppearance === 'dark' ? 'light' : 'dark';
  const toggleLabel = canToggle
    ? t(next === 'light' ? 'appearance.toggleToLight' : 'appearance.toggleToDark')
    : t(`appearance.${definition.appearances[0]}Only`, { world: worldName });
  // The film a world is inspired by (a title, untranslated), or a short
  // caption for the worlds that are ALUX's own.
  const caption = definition.inspiration ?? t(`worlds.${definition.id}.caption`);
  const explorerLabel = `${t('worldExplorer.open')} · ${t('worldExplorer.currentWorld', { world: worldName })}${
    definition.inspiration ? ` · ${t('worldExplorer.inspiredBy', { title: definition.inspiration })}` : ''
  }`;

  return (
    <div className="world-switch" role="group" aria-label={t(showWorld ? 'worlds.label' : 'appearance.label')}>
      <Tooltip text={toggleLabel} className="world-switch__slot">
        {/* eslint-disable-next-line design-system/no-raw-html-elements -- compact round toggle inside the world capsule */}
        <button
          type="button"
          className="world-switch__toggle"
          onClick={() => canToggle && setAppearance(next)}
          aria-label={toggleLabel}
          aria-disabled={!canToggle || undefined}
        >
          <Icon name={resolvedAppearance === 'dark' ? 'dark_mode' : 'light_mode'} size="md" />
        </button>
      </Tooltip>
      {showWorld && (
        <>
          <span className="world-switch__divider" aria-hidden="true" />
          <Tooltip text={t('worldExplorer.open')} className="world-switch__slot">
            {/* eslint-disable-next-line design-system/no-raw-html-elements -- world orb trigger; opens the World Explorer dialog */}
            <button
              type="button"
              className="world-switch__world"
              onClick={(event) => openExplorer(event.currentTarget)}
              onPointerEnter={preloadExplorer}
              onFocus={preloadExplorer}
              aria-haspopup="dialog"
              aria-expanded={explorerOpen}
              aria-label={explorerLabel}
            >
              <span className="world-orb" aria-hidden="true">
                <span className="world-motif" />
                <span className="world-orb__core" />
              </span>
              <span className="world-switch__text" aria-hidden="true">
                <span className="world-switch__name">{worldName}</span>
                <span className="world-switch__caption">{caption}</span>
              </span>
            </button>
          </Tooltip>
        </>
      )}
    </div>
  );
}
