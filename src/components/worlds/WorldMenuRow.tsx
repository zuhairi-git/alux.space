'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useWorld } from '@/context/WorldContext';
import { useTranslations } from '@/hooks/useTranslations';

/**
 * The world control in the phone menu: what it is ("World"), which one is
 * active and what pressing it does ("Change"). The parent opens the Explorer,
 * so it can close its own menu.
 */
export default function WorldMenuRow({ onOpen }: { onOpen: () => void }) {
  const { definition, explorerOpen } = useWorld();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);

  return (
    // eslint-disable-next-line design-system/no-raw-html-elements -- a full-width row of words
    <button
      type="button"
      className="flex min-h-11 w-full cursor-pointer items-center gap-x-2 text-start type-ui-body"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-expanded={explorerOpen}
    >
      <span className="text-[var(--muted-foreground)]">{t('worlds.label')}</span>
      <span>{t(definition.nameKey)}</span>
      <span className="ms-auto link">{t('worldExplorer.change')}</span>
    </button>
  );
}
