'use client';

import React, { useMemo, useState } from 'react';
import Navigation from '@/components/Navigation';
import PortfolioCard, { type PortfolioCardItem } from '@/components/portfolio/PortfolioCard';
import { Button, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';

interface Props {
  items: PortfolioCardItem[];
}

export default function PortfolioClient({ items }: Props) {
  const { locale } = useLanguage();
  const [tierFilter, setTierFilter] = useState<'all' | 'flagship' | 'strategy' | 'ai-ux'>('all');
  const [query, setQuery] = useState('');

  const publishedItems = useMemo(
    () => items.filter((item) => item.displayState === 'published'),
    [items]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedItems.filter((item) => {
      if (tierFilter !== 'all' && item.tier !== tierFilter) return false;
      if (!q) return true;
      const title = (item.title[locale as keyof typeof item.title] || item.title.en).toLowerCase();
      const desc = (item.desc[locale as keyof typeof item.desc] || item.desc.en).toLowerCase();
      const type = (item.type[locale as keyof typeof item.type] || item.type.en).toLowerCase();
      return title.includes(q) || desc.includes(q) || type.includes(q);
    });
  }, [locale, publishedItems, query, tierFilter]);

  const ui = {
    kicker:
      locale === 'fi'
        ? 'PORTFOLIO & INTERAKTIIVISET SOVELLUKSET'
        : locale === 'ar'
        ? 'معرض الأعمال والتطبيقات التفاعلية الحية'
        : 'PORTFOLIO & LIVE PRODUCT ECOSYSTEMS',
    title:
      locale === 'fi'
        ? 'Valitut työt, järjestelmät & live-prototyypit'
        : locale === 'ar'
        ? 'أعمال مختارة، أنظمة تصميم، وتطبيقات حية'
        : 'Selected Work, Systems & Live Applications',
    desc:
      locale === 'fi'
        ? '11 julkaistua tapaustutkimusta: kolmesta monialustaisesta tuoteekosysteemistä (iOS 26, Android 16 & Web) strategisiin simulaattoreihin ja AI-natiiveihin UX-työkaluihin.'
        : locale === 'ar'
        ? '11 دراسة حالة منشورة: من المنظومات متعددة المنصات (iOS 26 وAndroid 16 والويب) إلى محاكيات القرار ومختبرات الذكاء الاصطناعي.'
        : '11 published studies spanning multi-platform product ecosystems (iOS 26, Android 16 & Web), regulated product strategy simulators, and AI-native UX workbenches.',
    tabs: [
      {
        id: 'all' as const,
        label: locale === 'fi' ? 'Kaikki' : locale === 'ar' ? 'الكل' : 'All Work',
        count: publishedItems.length,
      },
      {
        id: 'flagship' as const,
        label:
          locale === 'fi'
            ? 'Live-ekosysteemit'
            : locale === 'ar'
            ? 'المنظومات التفاعلية'
            : 'Flagship Ecosystems',
        count: publishedItems.filter((i) => i.tier === 'flagship').length,
      },
      {
        id: 'strategy' as const,
        label:
          locale === 'fi'
            ? 'Strategia & Järjestelmät'
            : locale === 'ar'
            ? 'الاستراتيجية والأنظمة'
            : 'Strategy & Systems',
        count: publishedItems.filter((i) => i.tier === 'strategy').length,
      },
      {
        id: 'ai-ux' as const,
        label:
          locale === 'fi'
            ? 'AI-natiivi UX & Studiot'
            : locale === 'ar'
            ? 'الذكاء الاصطناعي والاستوديوهات'
            : 'AI-Native UX & Labs',
        count: publishedItems.filter((i) => i.tier === 'ai-ux').length,
      },
    ],
    searchPlaceholder:
      locale === 'fi'
        ? 'Hae projekteja tai alustoja...'
        : locale === 'ar'
        ? 'ابحث في المشاريع والمنصات...'
        : 'Search case studies or platforms...',
    tierHeadings: {
      flagship:
        locale === 'fi'
          ? '01 · Lippulaivaekosysteemit (iOS 26 · Android 16 · Web)'
          : locale === 'ar'
          ? '01 · منظومات المنتجات الحية (iOS 26 · Android 16 · Web)'
          : '01 · Flagship Multi-Platform Product Ecosystems',
      strategy:
        locale === 'fi'
          ? '02 · Tuotestrategia, Priorisointi & Design Systemit'
          : locale === 'ar'
          ? '02 · استراتيجية المنتج، الحوكمة وأنظمة التصميم'
          : '02 · Product Strategy, Governance & Design Systems',
      'ai-ux':
        locale === 'fi'
          ? '03 · AI-natiivi UX -sarja & Työpöytätyökalut'
          : locale === 'ar'
          ? '03 · سلسلة تجربة الذكاء الاصطناعي ومختبرات المكتب'
          : '03 · AI-Native UX Series & Interactive Desktop Labs',
    },
  };

  const renderTierSection = (tierKey: 'flagship' | 'strategy' | 'ai-ux') => {
    const group = filtered.filter((item) => item.tier === tierKey);
    if (group.length === 0) return null;
    return (
      <section key={tierKey} className="space-y-5">
        <div className="pb-3 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight">
            {ui.tierHeadings[tierKey]}
          </h2>
          <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
            {group.length}
          </span>
        </div>
        <div
          className={`grid grid-cols-1 ${
            tierKey === 'flagship' ? 'lg:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-3'
          } gap-6`}
        >
          {group.map((item, idx) => (
            <PortfolioCard key={item.link} item={item} index={idx} />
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
          <p className="editorial-kicker">{ui.kicker}</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
            {ui.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            {ui.desc}
          </p>
        </header>

        {/* Filter & Search Bar */}
        <div className="surface-panel rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            {ui.tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={tierFilter === tab.id ? 'primary' : 'tertiary'}
                size="sm"
                onClick={() => setTierFilter(tab.id)}
                className="rounded-xl shrink-0"
              >
                <span>{tab.label}</span>
                <span className="font-mono-tabular text-[11px] opacity-75">{tab.count}</span>
              </Button>
            ))}
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchPlaceholder}
            />
          </div>
        </div>

        {/* Tiered Showcase */}
        <div className="space-y-16">
          {tierFilter === 'all' ? (
            <>
              {renderTierSection('flagship')}
              {renderTierSection('strategy')}
              {renderTierSection('ai-ux')}
            </>
          ) : (
            renderTierSection(tierFilter)
          )}
        </div>
      </main>
    </div>
  );
}
