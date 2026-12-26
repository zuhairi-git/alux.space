'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from '@/hooks/useTranslations';
import { useLanguage } from '@/context/LanguageContext';
import { LiveRegion } from './LiveRegion';
import Icon from './Icon';

const SHOW_AFTER_PX = 300;

/**
 * Back-to-top control with a reading-progress ring.
 *
 * The ring traces how far down the page the reader is. Progress is written
 * to the `--btt-progress` custom property (0–1) once per animation frame, so
 * scrolling never re-renders React; CSS draws the ring from it.
 *
 * Styles live in src/design-system/controls.css (`.back-to-top*`); every
 * world restyles the same hooks (ring track, progress and core).
 */
const BackToTop: React.FC = () => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const label = t('blog.backToTop');

  useEffect(() => {
    let frame = 0;
    let last = 0;

    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
      buttonRef.current?.style.setProperty('--btt-progress', progress.toFixed(4));
      // Reading on: the button would only lie over the text. It is there again on the way up and at the end.
      if (y !== last) buttonRef.current?.toggleAttribute('data-reading', y > last && progress < 0.98);
      last = y;
      setIsVisible(y > SHOW_AFTER_PX);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // The page grows as images and lazy sections load; keep the ring honest.
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    resizeObserver?.observe(document.body);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resizeObserver?.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

    setAnnouncement(t('scrolledToTop'));
    setTimeout(() => setAnnouncement(''), 1000);
  };

  return (
    <>
      {/* Hidden with visibility (not unmounted), which also removes it from
          the tab order and the accessibility tree until it is useful. */}
      <button
        ref={buttonRef}
        id="back-to-top"
        type="button"
        onClick={scrollToTop}
        data-visible={isVisible ? 'true' : 'false'}
        className="back-to-top"
        aria-label={label}
        title={label}
      >
        <svg className="back-to-top__ring" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
          <path className="back-to-top__track" d="M28 3a25 25 0 1 1 0 50a25 25 0 1 1 0-50" pathLength={1} />
          <path className="back-to-top__progress" d="M28 3a25 25 0 1 1 0 50a25 25 0 1 1 0-50" pathLength={1} />
        </svg>
        <span className="back-to-top__core">
          <Icon name="arrow_upward" size="md" />
        </span>
      </button>

      <LiveRegion message={announcement} priority="polite" />
    </>
  );
};

export default BackToTop;
