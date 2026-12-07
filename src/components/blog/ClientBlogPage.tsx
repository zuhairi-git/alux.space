'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { Button, Icon, Input } from '@/design-system';
import BlogCard from './BlogCard';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { localizePath } from '@/i18n';
import { Post } from '@/app/blog/posts/data';

interface ClientBlogPageProps {
  posts: Post[];
}

const AUDIO_POST_MAP: Record<string, { src: string; duration: string }> = {
  'sharpened-by-machine': {
    src: '/audio/blog/Sharpened-by-the-Machine_ AI-and-Human-Development.mp3',
    duration: '12:15',
  },
  'primitive-human': {
    src: '/audio/blog/embracing-the-era-of-ai-en.mp3',
    duration: '08:45',
  },
};

const TOPIC_TRANSLATIONS: Record<string, { en: string; fi: string; ar: string }> = {
  'Artificial Intelligence': { en: 'Artificial Intelligence', fi: 'Tekoäly', ar: 'الذكاء الاصطناعي' },
  Technology: { en: 'Technology', fi: 'Teknologia', ar: 'التقنية' },
  Productivity: { en: 'Productivity', fi: 'Tuottavuus', ar: 'الإنتاجية' },
  Future: { en: 'Future', fi: 'Tulevaisuus', ar: 'المستقبل' },
  Ethics: { en: 'Ethics', fi: 'Etiikka', ar: 'الأخلاقيات' },
  Education: { en: 'Education', fi: 'Koulutus', ar: 'التعليم' },
  Innovation: { en: 'Innovation', fi: 'Innovaatio', ar: 'الابتكار' },
  'Design Process': { en: 'Design Process', fi: 'Suunnitteluprosessi', ar: 'منهجية التصميم' },
  Creativity: { en: 'Creativity', fi: 'Luovuus', ar: 'الإبداع' },
  'Critical Thinking': { en: 'Critical Thinking', fi: 'Kriittinen ajattelu', ar: 'التفكير النقدي' },
};

export default function ClientBlogPage({ posts }: ClientBlogPageProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();

  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const topTopics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag]) => tag);
  }, [posts]);

  const translateTopic = (tag: string) => {
    const entry = TOPIC_TRANSLATIONS[tag];
    if (!entry) return tag;
    return entry[locale as keyof typeof entry] ?? entry.en;
  };

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTopic = !selectedTopic || post.tags.includes(selectedTopic);
      if (!matchesTopic) return false;
      if (!q) return true;
      const loc = post.content[locale as keyof typeof post.content] || post.content.en;
      return (
        loc.title.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [locale, posts, searchQuery, selectedTopic]);

  const leadPost = filteredPosts[0] ?? null;
  const gridPosts = filteredPosts.slice(1);

  const ui = {
    kicker:
      locale === 'fi'
        ? 'ESSEET & KENTTÄMUISTIINPANOT'
        : locale === 'ar'
        ? 'مقالات وتأملات معمقة'
        : 'ESSAYS & FIELD NOTES',
    all: locale === 'fi' ? 'Kaikki aiheet' : locale === 'ar' ? 'جميع المواضيع' : 'All Topics',
    searchPlaceholder:
      locale === 'fi'
        ? 'Hae esseitä aiheella tai otsikolla...'
        : locale === 'ar'
        ? 'ابحث في المقالات والمواضيع...'
        : 'Search essays by topic or thesis...',
    leadBadge:
      locale === 'fi' ? 'PÄÄKIRJOITUS' : locale === 'ar' ? 'المقال الرئيسي' : 'LEAD ESSAY',
    readArticle:
      locale === 'fi' ? 'Lue artikkeli' : locale === 'ar' ? 'اقرأ المقال' : 'Read Essay',
    listenNow:
      locale === 'fi' ? 'Kuuntele' : locale === 'ar' ? 'استمع للمقال' : 'Listen',
    pauseAudio:
      locale === 'fi' ? 'Keskeytä' : locale === 'ar' ? 'إيقاف مؤقت' : 'Pause',
    empty:
      locale === 'fi'
        ? 'Ei hakua vastaavia artikkeleita.'
        : locale === 'ar'
        ? 'لا توجد مقالات مطابقة لبحثك.'
        : 'No essays match your current filter.',
  };

  return (
    <main className="min-h-screen pt-28 md:pt-36 pb-20 bg-background text-foreground" role="main">
      <div className="container mx-auto px-4 max-w-6xl space-y-12">
        {/* Editorial Masthead */}
        <header className="max-w-3xl space-y-3">
          <p className="editorial-kicker">{ui.kicker}</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
            {t('blogPage.title')}
          </h1>
          <p className="text-base sm:text-lg text-[var(--muted-foreground)] leading-relaxed">
            {t('blogPage.description')}
          </p>
        </header>

        {/* Search & Topic Bar */}
        <div className="surface-panel rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            <Button
              variant={selectedTopic === null ? 'primary' : 'tertiary'}
              size="sm"
              onClick={() => setSelectedTopic(null)}
              className="rounded-xl shrink-0"
            >
              <span>{ui.all}</span>
              <span className="font-mono-tabular text-[11px] opacity-75">{posts.length}</span>
            </Button>
            {topTopics.map((topic) => (
              <Button
                key={topic}
                variant={selectedTopic === topic ? 'primary' : 'tertiary'}
                size="sm"
                onClick={() => setSelectedTopic(topic === selectedTopic ? null : topic)}
                className="rounded-xl shrink-0"
              >
                {translateTopic(topic)}
              </Button>
            ))}
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchPlaceholder}
            />
          </div>
        </div>

        {/* Lead Essay Feature */}
        {leadPost && (() => {
          const loc = leadPost.content[locale as keyof typeof leadPost.content] || leadPost.content.en;
          const audioMeta = AUDIO_POST_MAP[leadPost.slug];
          const isLeadAudioPlaying = currentTrack?.id === leadPost.slug && isPlaying;

          return (
            <section className="surface-panel rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border-[var(--border-strong)]">
              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] bg-[var(--surface-2)]">
                <Image
                  src={leadPost.image}
                  alt={loc.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="editorial-kicker text-[10px] px-2.5 py-1 rounded-md bg-[var(--primary)]/12">
                      {ui.leadBadge}
                    </span>
                    <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
                      {loc.readTime}
                    </span>
                  </div>

                  <Link href={localizePath(`/blog/${leadPost.slug}`, locale)} className="block group">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug group-hover:text-[var(--primary)] transition-colors">
                      {loc.title}
                    </h2>
                  </Link>

                  <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed line-clamp-3">
                    {loc.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {leadPost.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-lg surface-elevated text-[var(--muted-foreground)]"
                      >
                        {translateTopic(tag)}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                  <Link
                    href={localizePath(`/blog/${leadPost.slug}`, locale)}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] text-xs sm:text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <span>{ui.readArticle}</span>
                    <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                  </Link>

                  {audioMeta && (
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() =>
                        playTrack({
                          id: leadPost.slug,
                          title: loc.title,
                          subtitle: 'Ali Al-Zuhairi · Essay Narration',
                          src: audioMeta.src,
                          slug: leadPost.slug === 'sharpened-by-machine' ? 'sharpened-by-machine' : 'embracing-ai-era',
                          durationLabel: audioMeta.duration,
                        })
                      }
                      leftIcon={<Icon name={isLeadAudioPlaying ? 'stop' : 'play_arrow'} size="xs" />}
                      className="rounded-xl"
                    >
                      <span>{isLeadAudioPlaying ? ui.pauseAudio : ui.listenNow}</span>
                      <span className="font-mono-tabular text-[11px] opacity-75">
                        {audioMeta.duration}
                      </span>
                    </Button>
                  )}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Remaining Essays Grid */}
        <AnimatePresence mode="wait">
          {filteredPosts.length === 0 ? (
            <div className="surface-panel rounded-2xl p-12 text-center text-sm text-[var(--muted-foreground)]">
              {ui.empty}
            </div>
          ) : (
            gridPosts.length > 0 && (
              <motion.div
                key={`${selectedTopic ?? 'all'}-${searchQuery}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {gridPosts.map((post, idx) => {
                  const loc = post.content[locale as keyof typeof post.content] || post.content.en;
                  return (
                    <BlogCard
                      key={post.slug}
                      post={{
                        slug: post.slug,
                        title: loc.title,
                        description: loc.description,
                        image: post.image,
                        publishedDate: loc.publishedDate,
                        readTime: loc.readTime,
                        tags: post.tags,
                      }}
                      index={idx + 1}
                      viewMode="standard"
                    />
                  );
                })}
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
