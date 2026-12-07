'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button, Icon, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { audioLibrary, getAudioCategories } from '@/data/audioLibrary';
import { localizePath } from '@/i18n';

export default function AudioLibrary() {
  const { locale } = useLanguage();
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => getAudioCategories(), []);

  const filteredEpisodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return audioLibrary.filter((item) => {
      const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  const featuredEpisode = useMemo(
    () => filteredEpisodes.find((e) => e.featured) ?? filteredEpisodes[0] ?? null,
    [filteredEpisodes]
  );

  const ui = {
    kicker:
      locale === 'fi'
        ? 'ÄÄNISTUDIO & PODCAST'
        : locale === 'ar'
        ? 'الاستوديو الصوتي والبودكاست'
        : 'AUDIO STUDIO & PODCAST',
    title:
      locale === 'fi'
        ? 'Kuuntelu & Äänisyvennykset'
        : locale === 'ar'
        ? 'المكتبة الصوتية والحلقات المعمقة'
        : 'Listening & Audio Deep-Dives',
    subtitle:
      locale === 'fi'
        ? 'Käynnistä mikä tahansa jakso ja jatka kuuntelua saumattomasti kelluvan minisoittimen avulla selatessasi sivustoa.'
        : locale === 'ar'
        ? 'شغّل أي حلقة صوتية وواصل الاستماع بسلاسة عبر المشغل المصغر العائم أثناء تصفح دراسات الحالة والمقالات.'
        : 'Start any episode or essay narration here—playback continues seamlessly in the floating dock while you explore case studies.',
    all: locale === 'fi' ? 'Kaikki jaksot' : locale === 'ar' ? 'جميع الحلقات' : 'All Episodes',
    search:
      locale === 'fi'
        ? 'Hae jaksoja tai aiheita...'
        : locale === 'ar'
        ? 'ابحث في الحلقات الصوتية...'
        : 'Search episodes or topics...',
    play: locale === 'fi' ? 'Toista' : locale === 'ar' ? 'تشغيل' : 'Play Episode',
    pause: locale === 'fi' ? 'Keskeytä' : locale === 'ar' ? 'إيقاف مؤقت' : 'Pause',
    details: locale === 'fi' ? 'Jaksosivu' : locale === 'ar' ? 'تفاصيل الحلقة' : 'Episode Notes',
    featured: locale === 'fi' ? 'SUOSITELTU JAKSO' : locale === 'ar' ? 'حلقة مميزة' : 'FEATURED EPISODE',
  };

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 md:pt-36 pb-24">
      <div className="container mx-auto px-4 max-w-6xl space-y-10">
        {/* Studio Header */}
        <header className="max-w-3xl space-y-3">
          <p className="editorial-kicker">{ui.kicker}</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            {ui.title}
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            {ui.subtitle}
          </p>
        </header>

        {/* Featured Studio Hero */}
        {featuredEpisode && (() => {
          const active = currentTrack?.id === featuredEpisode.id && isPlaying;
          return (
            <section className="rounded-3xl p-6 sm:p-8 lg:p-10 [background:var(--gradient-cosmic)] text-[var(--text-on-cosmic)] shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 relative aspect-[16/10] lg:aspect-square max-w-xs w-full mx-auto rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <Image
                  src={featuredEpisode.coverImage || '/images/main.jpg'}
                  alt={featuredEpisode.title}
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-tabular text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/15">
                    {ui.featured}
                  </span>
                  <span className="font-mono-tabular text-xs text-white/85">
                    {featuredEpisode.duration} · {featuredEpisode.format ?? 'MP3'}
                  </span>
                  {featuredEpisode.isMultiLanguage && (
                    <span className="font-mono-tabular text-[10px] px-2 py-0.5 rounded bg-white/15">
                      EN + FI
                    </span>
                  )}
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {featuredEpisode.title}
                </h2>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
                  {featuredEpisode.description}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <Button
                    variant="glass"
                    size="md"
                    onClick={() =>
                      playTrack({
                        id: featuredEpisode.id,
                        title: featuredEpisode.title,
                        subtitle: `${featuredEpisode.category} · ${featuredEpisode.author}`,
                        src: featuredEpisode.filePath,
                        slug: featuredEpisode.slug,
                        durationLabel: featuredEpisode.duration,
                      })
                    }
                    leftIcon={<Icon name={active ? 'stop' : 'play_arrow'} size="sm" />}
                    className="rounded-xl bg-white text-black hover:bg-white/90 border-white font-bold"
                  >
                    {active ? ui.pause : ui.play}
                  </Button>

                  <Link
                    href={localizePath(`/audio/${featuredEpisode.slug}`, locale)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>{ui.details}</span>
                    <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                  </Link>
                </div>
              </div>
            </section>
          );
        })()}

        {/* Filter & Search Toolbar */}
        <div className="surface-panel rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            <Button
              variant={selectedCategory === 'all' ? 'primary' : 'tertiary'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="rounded-xl shrink-0"
            >
              <span>{ui.all}</span>
              <span className="font-mono-tabular text-[11px] opacity-75">{audioLibrary.length}</span>
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? 'primary' : 'tertiary'}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className="rounded-xl shrink-0"
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="w-full md:w-72 shrink-0">
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.search}
              aria-label={ui.search}
            />
          </div>
        </div>

        {/* Episode Catalog */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredEpisodes.map((ep) => {
            const playingThis = currentTrack?.id === ep.id && isPlaying;
            return (
              <div
                key={ep.id}
                className={`surface-panel rounded-2xl p-5 flex flex-col justify-between gap-5 transition-colors ${
                  playingThis ? 'border-[var(--primary)]' : 'hover:border-[var(--primary)]/40'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[var(--surface-2)] border border-[var(--border-subtle)]">
                    <Image
                      src={ep.coverImage || '/images/main.jpg'}
                      alt={ep.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="editorial-kicker text-[10px]">{ep.category}</span>
                      <span className="font-mono-tabular text-[11px] text-[var(--muted-foreground)]">
                        · {ep.duration}
                      </span>
                      {ep.isMultiLanguage && (
                        <span className="font-mono-tabular text-[10px] px-1.5 py-0.5 rounded bg-[var(--primary)]/12 text-[var(--primary)]">
                          EN/FI
                        </span>
                      )}
                    </div>
                    <Link
                      href={localizePath(`/audio/${ep.slug}`, locale)}
                      className="block font-bold text-base sm:text-lg leading-snug hover:text-[var(--primary)] transition-colors"
                    >
                      {ep.title}
                    </Link>
                    <p className="text-xs sm:text-sm text-[var(--muted-foreground)] line-clamp-2 leading-relaxed">
                      {ep.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <Button
                    variant={playingThis ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() =>
                      playTrack({
                        id: ep.id,
                        title: ep.title,
                        subtitle: `${ep.category} · ${ep.author}`,
                        src: ep.filePath,
                        slug: ep.slug,
                        durationLabel: ep.duration,
                      })
                    }
                    leftIcon={<Icon name={playingThis ? 'stop' : 'play_arrow'} size="xs" />}
                    className="rounded-xl"
                  >
                    {playingThis ? ui.pause : ui.play}
                  </Button>

                  <Link
                    href={localizePath(`/audio/${ep.slug}`, locale)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                  >
                    <span>{ui.details}</span>
                    <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
