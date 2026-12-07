'use client';

import React from 'react';
import Icon from '@/components/ui/Icon';
import { useLanguage } from '@/context/LanguageContext';

const MAX_YEARS = 12;

interface StatHue {
  chip: string;
  number: string;
  tint: string;
  border: string;
}

const HUES: Record<'violet' | 'pink' | 'cyan' | 'ember', StatHue> = {
  violet: {
    chip: 'bg-gradient-to-br from-[var(--color-violet-500)] to-[var(--color-fuchsia-500)]',
    number: 'from-[var(--color-violet-500)] to-[var(--color-fuchsia-600)]',
    tint: 'from-[var(--color-violet-500)]/10',
    border: 'hover:border-[var(--color-violet-400)]/60',
  },
  pink: {
    chip: 'bg-gradient-to-br from-[var(--color-pink-500)] to-[var(--color-rose-500)]',
    number: 'from-[var(--color-pink-500)] to-[var(--color-rose-500)]',
    tint: 'from-[var(--color-pink-500)]/10',
    border: 'hover:border-[var(--color-pink-400)]/60',
  },
  cyan: {
    chip: 'bg-gradient-to-br from-[var(--color-cyan-500)] to-[var(--color-blue-600)]',
    number: 'from-[var(--color-cyan-500)] to-[var(--color-blue-600)]',
    tint: 'from-[var(--color-cyan-500)]/10',
    border: 'hover:border-[var(--color-cyan-400)]/60',
  },
  ember: {
    chip: 'bg-gradient-to-br from-[var(--color-ember-500)] to-[var(--color-gold-600)]',
    number: 'from-[var(--color-ember-500)] to-[var(--color-ember-600)]',
    tint: 'from-[var(--color-ember-500)]/10',
    border: 'hover:border-[var(--color-ember-400)]/60',
  },
};

interface Stat {
  since: number;
  icon: string;
  hue: keyof typeof HUES;
  label: { en: string; fi: string; ar: string };
}

const STATS: Stat[] = [
  {
    since: 2014,
    icon: 'palette',
    hue: 'violet',
    label: { en: 'Product & UX Design', fi: 'Tuote- & UX-suunnittelu', ar: 'تصميم المنتجات وتجربة المستخدم' },
  },
  {
    since: 2018,
    icon: 'groups',
    hue: 'pink',
    label: { en: 'Product Leadership', fi: 'Tuotejohtajuus', ar: 'قيادة وإدارة المنتجات' },
  },
  {
    since: 2017,
    icon: 'psychology',
    hue: 'cyan',
    label: { en: 'Systems & Research', fi: 'Järjestelmät & Tutkimus', ar: 'أنظمة التصميم وأبحاث المستخدمين' },
  },
  {
    since: 2019,
    icon: 'code',
    hue: 'ember',
    label: { en: 'AI & Frontend Prototyping', fi: 'AI- & Frontend-prototypointi', ar: 'الذكاء الاصطناعي والنماذج البرمجية' },
  },
];

export default function ExperienceStats() {
  const { locale } = useLanguage();
  const yearsWord = locale === 'fi' ? 'vuotta' : locale === 'ar' ? 'سنوات' : 'years';
  const currentYear = new Date().getFullYear();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {STATS.map((stat) => {
        const hue = HUES[stat.hue];
        const label = stat.label[locale as keyof typeof stat.label] ?? stat.label.en;
        const years = currentYear - stat.since;
        const value = `${years}+`;
        return (
          <div
            key={stat.label.en}
            className={`group relative overflow-hidden rounded-2xl surface-panel p-5 transition-all duration-300 hover:-translate-y-0.5 ${hue.border}`}
            aria-label={`${value} ${yearsWord} — ${label}`}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${hue.tint} to-transparent pointer-events-none`}
              aria-hidden="true"
            />

            <span
              className="absolute top-4 end-4 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--primary)]/10"
              aria-hidden="true"
            >
              <Icon name={stat.icon} size="sm" tone="primary" />
            </span>

            <div className="relative">
              <p className="flex items-baseline gap-1.5 pe-11">
                <span
                  className={`font-mono-tabular text-3xl md:text-4xl font-extrabold leading-none tracking-tight bg-gradient-to-r ${hue.number} bg-clip-text text-transparent`}
                >
                  {value}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {yearsWord}
                </span>
              </p>
              <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{label}</p>

              <div className="flex gap-1 mt-3.5" aria-hidden="true">
                {Array.from({ length: MAX_YEARS }, (_, i) => (
                  <span
                    key={i}
                    className={`h-1 flex-1 rounded-full ${
                      i < Math.min(years, MAX_YEARS) ? hue.chip : 'bg-[var(--stepper-inactive-color)]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
