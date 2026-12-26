'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import type { MetricSource } from '@/content/schema';

/**
 * Where a figure comes from, said out loud.
 *
 * A measured figure needs no tag. An estimated or illustrative one always
 * carries one, so a placeholder can never pass for a result (strategy §6.6).
 */
export function SourceTag({ source, className = '' }: { source: MetricSource; className?: string }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  if (source === 'measured') return null;

  return (
    <span
      title={t(`metric.${source}Hint`)}
      className={`inline-flex items-center type-micro px-1.5 rounded border border-current/30 ${className}`}
    >
      {t(`metric.${source}`)}
    </span>
  );
}

/** A bare figure ("−40%", "42% → 11%") always reads left to right. One with an
    Arabic word in it ("187.7 مليار") follows the sentence order of the page. */
const HAS_ARABIC = /\p{Script=Arabic}/u;

interface MetricBlockProps {
  value: string;
  label: string;
  source: MetricSource;
  className?: string;
}

/**
 * MetricBlock — one figure in a case study: the number in the project accent,
 * what it counts, and where it comes from.
 */
export default function MetricBlock({ value, label, source, className = '' }: MetricBlockProps) {
  return (
    <div
      data-source={source}
      className={`surface-panel rounded-2xl p-5 flex flex-col gap-2 ${className}`}
    >
      <span
        className="type-metric nums-tabular self-start text-[var(--project-accent)]"
        dir={HAS_ARABIC.test(value) ? undefined : 'ltr'}
      >
        {value}
      </span>
      <span className="type-body-sm wrap-anywhere text-[var(--foreground)]">{label}</span>
      <SourceTag source={source} className="self-start text-[var(--muted-foreground)]" />
    </div>
  );
}
