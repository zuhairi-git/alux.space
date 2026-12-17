'use client';

import React from 'react';
import { Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';

/**
 * The world control in the mobile menu: a full-width, labelled row that says
 * what it is ("World"), which world is active and what pressing it does
 * ("Change"). The parent opens the Explorer, so it can close its own menu.
 */
export default function WorldMenuRow({ onOpen }: { onOpen: () => void }) {
  const { definition, explorerOpen } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);

  return (
    // eslint-disable-next-line design-system/no-raw-html-elements -- full-width two-line row; the DS Button is single-line
    <button
      type="button"
      className="world-menu-row surface-panel"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-expanded={explorerOpen}
    >
      <span className="world-orb" aria-hidden="true">
        <span className="world-motif" />
        <span className="world-orb__core" />
      </span>
      <span className="world-menu-row__text">
        <span className="world-menu-row__label">{t('worlds.label')}</span>
        <span className="world-menu-row__name">{t(definition.nameKey)}</span>
      </span>
      <span className="world-menu-row__action">
        {t('worldExplorer.change')}
        <Icon name="chevron_right" size="sm" className="rtl-mirror" />
      </span>
    </button>
  );
}
