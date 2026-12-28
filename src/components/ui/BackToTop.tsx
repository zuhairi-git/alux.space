'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from '@/hooks/useTranslations';
import { useLanguage } from '@/context/LanguageContext';
import { getMotionLevel } from '@/design-system/space/motion';
import { LiveRegion } from './LiveRegion';

const SHOW_AFTER_PX = 300;
/** How long after the last scroll the water lies still, in milliseconds. */
const CALM_AFTER = 900;

const Arrow = () => (
  <svg viewBox="0 0 14 20" className="back-to-top__arrow">
    <path d="M7 19V1.5M1 7.5l6-6 6 6" />
  </svg>
);

/**
 * The way back up: an arrow in a button that fills with water as you go down the page, and is full at its end.
 * The water has a wave on it while the page moves.
 * How far you are (0 to 1) is written to --btt-progress once per animation
 * frame, so scrolling never re-renders React. Styles: `.back-to-top` in
 * src/design-system/controls.css.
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
    let last = window.scrollY;
    let calming = 0;

    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
      buttonRef.current?.style.setProperty('--btt-progress', progress.toFixed(4));
      if (y !== last) {
        buttonRef.current?.setAttribute('data-moving', '');
        window.clearTimeout(calming);
        calming = window.setTimeout(() => buttonRef.current?.removeAttribute('data-moving'), CALM_AFTER);
      }
      last = y;
      setIsVisible(y > SHOW_AFTER_PX);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // The page grows as images and lazy sections load; keep the water honest.
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    resizeObserver?.observe(document.body);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(calming);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resizeObserver?.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    const still = getMotionLevel() === 'still';
    window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    if (!still) buttonRef.current?.setAttribute('data-leaving', '');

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
        <span className="back-to-top__water" aria-hidden="true">
          <svg viewBox="0 0 80 8" preserveAspectRatio="none">
            <path d="M0 4Q10 0 20 4T40 4T60 4T80 4V8H0z" />
          </svg>
        </span>
        {/* The arrow twice, dry and under water, so its colour changes where the water reaches it. */}
        <span className="back-to-top__dry" aria-hidden="true" onAnimationEnd={() => buttonRef.current?.removeAttribute('data-leaving')}>
          <Arrow />
        </span>
        <span className="back-to-top__wet" aria-hidden="true"><Arrow /></span>
      </button>

      <LiveRegion message={announcement} priority="polite" />
    </>
  );
};

export default BackToTop;
