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
 * Where something is still to come: a quiet patch of the wall that breathes
 * (`.ds-skeleton` in src/design-system/worlds/engine.css).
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
