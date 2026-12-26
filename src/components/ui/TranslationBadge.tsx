'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Icon from '@/components/ui/Icon';
import { useTranslations } from '@/hooks/useTranslations';

/**
 * Discloses that the current language is machine-translated.
 *
 * Which locales get the badge comes from `machineTranslated` in src/i18n.ts,
 * so a new language declares its own status instead of being hard-coded here.
 *
 * It is a button, so the disclosure opens by hover, tap and keyboard alike, and
 * a screen reader hears the sentence whether it is open or not. On a phone it
 * sits on the end side above "back to top", because actions are start-aligned
 * and would be covered anywhere else.
 */
export default function TranslationBadge() {
  const { locale, config } = useLanguage();
  const { t } = useTranslations(locale);
  const [open, setOpen] = useState(false);

  if (!config.machineTranslated) return null;

  return (
    <button
      type="button"
      onClick={() => setOpen((value) => !value)}
      onBlur={() => setOpen(false)}
      className="group fixed bottom-6 start-4 z-50 flex h-11 min-w-11 items-center justify-center rounded-full border border-[var(--badge-overlay-border)] bg-[var(--badge-overlay-bg)] px-3 text-white shadow-lg backdrop-blur-sm max-lg:bottom-40 max-lg:start-auto max-lg:end-4"
    >
      <Icon name="auto_awesome" size="sm" />
      <span
        className={`type-body-sm whitespace-nowrap overflow-hidden transition-[max-width,padding] duration-300 group-hover:max-w-64 group-hover:ps-2 group-focus-visible:max-w-64 group-focus-visible:ps-2 motion-reduce:transition-none ${
          open ? 'max-w-64 ps-2' : 'max-w-0'
        }`}
      >
        {t('translationBadge.machineTranslated')}
      </span>
    </button>
  );
}
