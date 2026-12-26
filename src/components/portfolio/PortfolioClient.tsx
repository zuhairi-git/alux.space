'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Navigation from '@/components/Navigation';
import PortfolioCard from '@/components/portfolio/PortfolioCard';
import { Button, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { PROJECT_TIERS, publishedProjects } from '@/content/portfolio';
import { localize, type ProjectTier } from '@/content/schema';

type TierFilter = 'all' | ProjectTier;

const isTier = (value: string | null): value is ProjectTier =>
  PROJECT_TIERS.includes(value as ProjectTier);

export default function PortfolioClient() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [query, setQuery] = useState('');
  const [restored, setRestored] = useState(false);

  // The filter lives in the address (?tier=…&q=…) so a filtered view can be
  // shared. It is read once after load and written back as it changes; the
  // page itself stays static.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tier = params.get('tier');
    if (isTier(tier)) setTierFilter(tier);
    const q = params.get('q');
    if (q) setQuery(q);
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    const params = new URLSearchParams(window.location.search);
    if (tierFilter === 'all') params.delete('tier');
    else params.set('tier', tierFilter);
    if (query.trim()) params.set('q', query.trim());
    else params.delete('q');
    const search = params.toString();
    window.history.replaceState(
      window.history.state,
      '',
      `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`
    );
  }, [restored, tierFilter, query]);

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
        <div className="pb-3 border-b border-[var(--border-subtle)] flex items-baseline justify-between gap-4">
          <h2 className="type-h3">{t(`portfolioPage.tiers.${tier}.heading`)}</h2>
          <span className="type-ui-data text-[var(--muted-foreground)]">{group.length}</span>
        </div>
        {/* Flagships get the full width, one to a row, with the cover beside
            the text. The other tiers are compact cards, two or three across. */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            tier === 'flagship' ? '' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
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

      <main id="main-content" className="pt-10 lg:pt-36 pb-24 container mx-auto px-4 max-w-6xl space-y-12">
        <div className="space-y-8">
          <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <p className="editorial-kicker">{t('portfolioPage.kicker')}</p>
              <h1 className="type-h1">{t('portfolioPage.title')}</h1>
              <p className="type-lead measure-lead text-[var(--muted-foreground)]">
                {t('portfolioPage.description', { count: publishedProjects.length })}
              </p>
            </div>
            <div className="w-full lg:w-80 shrink-0">
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
              />
            </div>
          </header>

          <div
            role="group"
            aria-label={t('portfolioPage.filters')}
            className="surface-panel rounded-2xl p-2 flex items-center gap-1.5 max-lg:overflow-x-auto lg:flex-wrap no-scrollbar"
          >
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={tierFilter === tab.id ? 'primary' : 'tertiary'}
                aria-pressed={tierFilter === tab.id}
                onClick={() => setTierFilter(tab.id)}
                className="rounded-xl shrink-0"
              >
                <span>{t(`portfolioPage.tiers.${tab.id}.tab`)}</span>
                <span className="type-ui-data">{tab.count}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Tiered Showcase */}
        {filtered.length === 0 ? (
          <p className="surface-panel rounded-2xl p-12 text-center type-body-sm text-[var(--muted-foreground)]">
            {t('portfolioPage.empty')}
          </p>
        ) : (
          <div className="space-y-16">
            {tierFilter === 'all'
              ? PROJECT_TIERS.map(renderTierSection)
              : renderTierSection(tierFilter)}
          </div>
        )}
      </main>
    </div>
  );
}
