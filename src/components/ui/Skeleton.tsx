'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getTranslation } from '@/utils/translations';

type SkeletonVariant = 'text' | 'circular' | 'rectangular';

interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  lines?: number;
  className?: string;
  /** Hide from assistive tech when a parent region already announces loading. */
  decorative?: boolean;
}

/*
 * Placeholder blocks. Their look — radius, fill, shimmer — comes from the
 * active world (`.ds-skeleton` in src/design-system/worlds/*.css), so a
 * skeleton in Multiverse is an inked halftone panel and in Trisolaris a
 * scanned hairline frame, with no per-world logic here.
 */

const px = (value: string | number | undefined) => (typeof value === 'number' ? `${value}px` : value);

export default function Skeleton({
  variant = 'text',
  width,
  height,
  lines = 1,
  className = '',
  decorative = false,
}: SkeletonProps) {
  const { locale } = useLanguage();
  const a11y = decorative
    ? ({ 'aria-hidden': true } as const)
    : ({ role: 'status', 'aria-busy': true, 'aria-label': getTranslation(locale, 'loading.content') } as const);

  if (variant === 'circular') {
    const size = px(width || height || 40);
    return <div {...a11y} className={`ds-skeleton ds-skeleton--circle shrink-0 ${className}`} style={{ width: size, height: size }} />;
  }

  if (variant === 'rectangular') {
    return (
      <div
        {...a11y}
        className={`ds-skeleton ds-skeleton--block ${className}`}
        style={{ width: width ? px(width) : '100%', height: height ? px(height) : '120px' }}
      />
    );
  }

  return (
    <div {...a11y} className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="ds-skeleton ds-skeleton--line"
          style={{
            width: i === lines - 1 && lines > 1 ? '75%' : width ? px(width) : '100%',
            height: height ? px(height) : '14px',
          }}
        />
      ))}
    </div>
  );
}

/**
 * A card-shaped placeholder built from the real card shell, so it takes the
 * active world's geometry, border and surface automatically.
 */
export function SkeletonCard({ media = true, lines = 3, className = '' }: { media?: boolean; lines?: number; className?: string }) {
  const { locale } = useLanguage();
  return (
    <div role="status" aria-busy="true" aria-label={getTranslation(locale, 'loading.content')} className={`theme-card ${className}`}>
      <div className="theme-card-content p-5 gap-4">
        {media && <Skeleton variant="rectangular" height={160} decorative />}
        <Skeleton variant="text" width="40%" height={12} decorative />
        <Skeleton variant="text" lines={lines} decorative />
      </div>
    </div>
  );
}
