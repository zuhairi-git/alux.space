'use client';

import React from 'react';
import { setMotionPreference, useMotionLevel } from '@/design-system/space/motion';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';

/** What you are reading: the last stop or section that has reached the upper part of the screen. */
function placeOnPage(): Element | undefined {
  if (window.scrollY < 8) return undefined;
  return Array.from(document.querySelectorAll('main [data-stop], main section, main h2'))
    .filter((element) => element.getClientRects().length > 0 && element.getBoundingClientRect().top <= window.innerHeight * 0.4)
    .pop();
}

/**
 * Turns movement on and off. A page is laid out differently without it, so you
 * are taken to the same place in the new layout. The stylesheet picks the icon
 * before the first paint (.when-moving, .when-still in header.css).
 */
export default function MotionSwitch({ labelled = false, className = '' }: { labelled?: boolean; className?: string }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const on = useMotionLevel() !== 'still';

  const change = () => {
    const place = placeOnPage();
    setMotionPreference(!on);
    if (place) requestAnimationFrame(() => requestAnimationFrame(() => place.scrollIntoView({ behavior: 'instant' })));
  };

  return (
    <button
      type="button"
      className={`site-tool ${className}`}
      aria-pressed={on}
      aria-label={labelled ? undefined : t('motion.label')}
      title={labelled ? undefined : t(on ? 'motion.turnOff' : 'motion.turnOn')}
      onClick={change}
    >
      <svg viewBox="0 0 24 24" className="when-moving" aria-hidden="true">
        <path d="M9 6v12M15 6v12" />
      </svg>
      <svg viewBox="0 0 24 24" className="when-still" aria-hidden="true">
        <path d="M8.5 6v12l9.5-6z" />
      </svg>
      {labelled && <span>{t('motion.label')}</span>}
    </button>
  );
}
