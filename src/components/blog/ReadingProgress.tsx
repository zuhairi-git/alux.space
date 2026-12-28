'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { LiveRegion } from '../ui/LiveRegion';
import './reading.css';

/** How much of an element has been read: 0 when its first line is in the middle of the screen, 1 when its last line is. */
export function readShare(id: string) {
  const text = document.getElementById(id)?.getBoundingClientRect();
  if (!text) return 0;
  return Math.min(1, Math.max(0, (window.innerHeight / 2 - text.top) / Math.max(text.height, 1)));
}

/**
 * How far you are in an article, for screen readers only. On the screen the outline beside the text and
 * the water in the way back up (BackToTop.tsx) say it.
 */
export function ReadingProgress({ articleId }: { articleId: string }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [percent, setPercent] = useState<number | null>(null);
  // Said once per quarter, not at every step.
  const quarter = Math.floor((percent ?? 0) / 25) * 25;

  useEffect(() => {
    const onScroll = () => {
      const share = readShare(articleId);
      setPercent(Math.round(share * 100));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [articleId]);

  return (
    <>
      <div
        hidden={percent === null}
        className="sr-only"
        role="progressbar"
        aria-label={t('blog.aria.progress')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent ?? 0}
        aria-valuetext={t('blog.aria.progressValue', { percent: percent ?? 0 })}
      />
      <LiveRegion message={quarter > 0 ? t('blog.aria.progressAnnounce', { percent: quarter }) : ''} />
    </>
  );
}
