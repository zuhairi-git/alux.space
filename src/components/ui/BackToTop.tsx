'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from '@/hooks/useTranslations';
import { useLanguage } from '@/context/LanguageContext';
import { getMotionLevel } from '@/design-system/space/motion';
import { LiveRegion } from './LiveRegion';

const SHOW_AFTER_PX = 300;

/**
 * The way back up: an arrow, and a line under it that grows as you read.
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
    // The page grows as images and lazy sections load; keep the line honest.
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
    window.scrollTo({ top: 0, behavior: getMotionLevel() === 'still' ? 'auto' : 'smooth' });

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
        <svg viewBox="0 0 14 20" className="back-to-top__arrow" aria-hidden="true">
          <path d="M7 19V1.5M1 7.5l6-6 6 6" />
        </svg>
      </button>

      <LiveRegion message={announcement} priority="polite" />
    </>
  );
};

export default BackToTop;
