'use client';

import React, { useMemo, useState } from 'react';
import Navigation from '@/components/Navigation';
import PortfolioCard from '@/components/portfolio/PortfolioCard';
import { Button, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { PROJECT_TIERS, publishedProjects } from '@/content/portfolio';
import { localize, type ProjectTier } from '@/content/schema';

type TierFilter = 'all' | ProjectTier;

export default function PortfolioClient() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedProjects.filter((project) => {
      if (tierFilter !== 'all' && project.tier !== tierFilter) return false;
      if (!q) return true;
      return [project.title, project.summary, project.discipline].some((field) =>
        localize(field, locale).toLowerCase().includes(q)
      );
    });
  }, [locale, query, tierFilter]);

  const tabs: { id: TierFilter; count: number }[] = [
    { id: 'all', count: publishedProjects.length },
    ...PROJECT_TIERS.map((tier) => ({
      id: tier,
      count: publishedProjects.filter((project) => project.tier === tier).length,
    })),
  ];

  const searchPlaceholder = t('portfolioPage.searchPlaceholder');

  const renderTierSection = (tier: ProjectTier) => {
    const group = filtered.filter((project) => project.tier === tier);
    if (group.length === 0) return null;
    return (
      <section key={tier} className="space-y-5">
        <div className="pb-3 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight">
            {t(`portfolioPage.tiers.${tier}.heading`)}
          </h2>
          <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
            {group.length}
          </span>
        </div>
        <div
          className={`grid grid-cols-1 ${
            tier === 'flagship' ? 'lg:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-3'
          } gap-6`}
        >
          {group.map((project) => (
            <PortfolioCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="pt-28 md:pt-36 pb-24 container mx-auto px-4 max-w-6xl space-y-12">
        {/* Masthead */}
        <header className="max-w-3xl space-y-3">
          <p className="editorial-kicker">{t('portfolioPage.kicker')}</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
            {t('portfolioPage.title')}
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            {t('portfolioPage.description', { count: publishedProjects.length })}
          </p>
        </header>

        {/* Filter & Search Bar */}
        <div className="surface-panel rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={tierFilter === tab.id ? 'primary' : 'tertiary'}
                size="sm"
                onClick={() => setTierFilter(tab.id)}
                className="rounded-xl shrink-0"
              >
                <span>{t(`portfolioPage.tiers.${tab.id}.tab`)}</span>
                <span className="font-mono-tabular type-micro opacity-75">{tab.count}</span>
              </Button>
            ))}
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
            />
          </div>
        </div>

        {/* Tiered Showcase */}
        <div className="space-y-16">
          {tierFilter === 'all'
            ? PROJECT_TIERS.map(renderTierSection)
            : renderTierSection(tierFilter)}
        </div>
      </main>
    </div>
  );
}
