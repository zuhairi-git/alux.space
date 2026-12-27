'use client';

import React, { useSyncExternalStore } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';

const COOKIE = 'alux-design';
/** `next dev` has no functions/_middleware.js, so there the previous design is the one that is live. */
const LOCAL = process.env.NODE_ENV === 'development';
const never = () => () => {};
/** The middleware sets the cookie wherever the previous design can be reached. */
const hasOther = () => LOCAL || document.cookie.includes(`${COOKIE}=`);

function showPrevious() {
  if (LOCAL) {
    window.location.href = `https://alux.space${window.location.pathname}`;
    return;
  }
  document.cookie = `${COOKIE}=classic; path=/; max-age=31536000; samesite=lax; secure`;
  window.location.reload();
}

/** Whether there is another design of the whole site, and the way to it. */
export function useOtherDesign() {
  return { available: useSyncExternalStore(never, hasOther, () => false), showPrevious };
}

/**
 * Back to the previous design of the whole site, on the same page. Nothing is
 * shown where there is no other design. The way here from the previous design
 * is public/design-switch.js.
 */
export default function DesignSwitch({ labelled = false }: { labelled?: boolean }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { available } = useOtherDesign();
  if (!available) return null;
  const label = t('designSwitch.toPrevious');

  return (
    // eslint-disable-next-line design-system/no-raw-html-elements -- an icon in a line of words, not a button shape
    <button
      type="button"
      className="site-tool"
      onClick={showPrevious}
      aria-label={labelled ? undefined : label}
      title={labelled ? undefined : label}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.5 8.5v-4h11v11h-4" />
        <path d="M4.5 8.5h11v11h-11z" />
      </svg>
      {labelled && <span>{t('designSwitch.previous')}</span>}
    </button>
  );
}
