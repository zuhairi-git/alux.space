'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';

/**
 * Says that the current language is machine-translated: a quiet line under the
 * header, in plain sight on every page of that language.
 *
 * Which languages get it comes from `machineTranslated` in src/i18n.ts, so a
 * new language declares its own status instead of being hard-coded here.
 */
export default function TranslationBadge() {
  const { locale, config } = useLanguage();
  const { t } = useTranslations(locale);

  if (!config.machineTranslated) return null;
  return (
    <aside aria-labelledby="translation-note" className="px-page text-end type-ui-meta text-[var(--muted-foreground)]">
      <p id="translation-note">{t('translationBadge.machineTranslated')}</p>
    </aside>
  );
}
