'use client';

import type { CSSProperties } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { setCorners, useCorners } from '@/worlds/corners';

/** Boxy at one end, rounded at the other. The whole site follows while you drag. Styles: explorer.css. */
export default function CornerSlider() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const value = useCorners();
  const said = value === 0 ? t('corners.boxy') : value === 100 ? t('corners.rounded') : `${value}%`;

  return (
    <div className="corner-slider">
      <span className="type-ui-body" aria-hidden="true">
        {t('corners.boxy')}
      </span>
      {/* eslint-disable-next-line design-system/no-raw-html-elements -- Slider.tsx shows a number; here the two ends say it */}
      <input
        type="range"
        className="ds-slider"
        min={0}
        max={100}
        step={5}
        value={value}
        aria-label={t('corners.label')}
        aria-valuetext={said}
        onChange={(event) => setCorners(Number(event.target.value))}
        style={{ '--slider-share': `${value}%` } as CSSProperties}
      />
      <span className="type-ui-body" aria-hidden="true">
        {t('corners.rounded')}
      </span>
    </div>
  );
}
