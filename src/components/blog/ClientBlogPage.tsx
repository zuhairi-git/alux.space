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
import { leadPost as pickLeadPost, postCopy, posts } from '@/content/blog';
import { topicLabel } from '@/content/blog/topics';
import { getAudioBySlug } from '@/content/audio';
import { readingTimeLabel } from '@/utils/readingTime';

export default function ClientBlogPage() {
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
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTopic = !selectedTopic || post.tags.includes(selectedTopic);
      if (!matchesTopic) return false;
      if (!q) return true;
      const copy = postCopy(post, locale);
      return (
        copy.title.toLowerCase().includes(q) ||
        copy.description.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [locale, searchQuery, selectedTopic]);

  // The featured post leads; without one in the current filter, the newest does.
  const leadPost = pickLeadPost(filteredPosts);
  const gridPosts = filteredPosts.filter((post) => post !== leadPost);

  const searchPlaceholder = t('blogPage.searchPlaceholder');

  return (
    <main className="min-h-screen pt-28 md:pt-36 pb-20 bg-background text-foreground" role="main">
      <div className="container mx-auto px-4 max-w-6xl space-y-12">
        {/* Editorial Masthead */}
        <header className="max-w-3xl space-y-3">
          <p className="editorial-kicker">{t('blogPage.kicker')}</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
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
              <span>{t('blogPage.allTopics')}</span>
              <span className="font-mono-tabular type-micro opacity-75">{posts.length}</span>
            </Button>
            {topTopics.map((topic) => (
              <Button
                key={topic}
                variant={selectedTopic === topic ? 'primary' : 'tertiary'}
                size="sm"
                onClick={() => setSelectedTopic(topic === selectedTopic ? null : topic)}
                className="rounded-xl shrink-0"
              >
                {topicLabel(topic, locale)}
              </Button>
            ))}
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
            />
          </div>
        </div>

        {/* Lead Essay Feature */}
        {leadPost && (() => {
          const copy = postCopy(leadPost, locale);
          const narration = leadPost.audio ? getAudioBySlug(leadPost.audio) : null;
          const isLeadAudioPlaying = currentTrack?.id === leadPost.slug && isPlaying;

          return (
            <section className="surface-panel rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border-[var(--border-strong)]">
              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[380px] bg-[var(--surface-2)]">
                <Image
                  src={leadPost.image}
                  alt={copy.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="editorial-kicker px-2.5 py-1 rounded-md bg-[var(--primary)]/12">
                      {t('blogPage.leadBadge')}
                    </span>
                    <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
                      {readingTimeLabel(t, leadPost.readingMinutes)}
                    </span>
                  </div>

                  <Link href={localizePath(`/blog/${leadPost.slug}`, locale)} className="block group">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug group-hover:text-[var(--primary)] transition-colors">
                      {copy.title}
                    </h2>
                  </Link>

                  <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed line-clamp-3">
                    {copy.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {leadPost.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-lg surface-elevated text-[var(--muted-foreground)]"
                      >
                        {topicLabel(tag, locale)}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                  <Link
                    href={localizePath(`/blog/${leadPost.slug}`, locale)}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] text-xs sm:text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <span>{t('blogPage.readEssay')}</span>
                    <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                  </Link>

                  {narration && (
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() =>
                        playTrack({
                          id: leadPost.slug,
                          title: copy.title,
                          subtitle: `${leadPost.author} · ${t('blog.audioEssay')}`,
                          src: narration.filePath,
                          slug: narration.slug,
                          durationLabel: narration.duration,
                        })
                      }
                      leftIcon={<Icon name={isLeadAudioPlaying ? 'stop' : 'play_arrow'} size="xs" />}
                      className="rounded-xl"
                    >
                      <span>{isLeadAudioPlaying ? t('blogPage.pause') : t('blogPage.listen')}</span>
                      <span className="font-mono-tabular type-micro opacity-75">
                        {narration.duration}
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
              {t('blogPage.empty')}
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
                  const copy = postCopy(post, locale);
                  return (
                    <BlogCard
                      key={post.slug}
                      post={{
                        slug: post.slug,
                        title: copy.title,
                        description: copy.description,
                        image: post.image,
                        publishedDate: post.date,
                        readTime: readingTimeLabel(t, post.readingMinutes),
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
