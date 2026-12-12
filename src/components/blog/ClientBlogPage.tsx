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
import { leadPost as pickLeadPost, postCopy, postLocales, posts } from '@/content/blog';
import { topicLabel } from '@/content/blog/topics';
import { getAudioBySlug } from '@/content/audio';
import type { Post } from '@/content/schema';
import { readingTimeLabel } from '@/utils/readingTime';

// A small archive is scanned faster than it is searched. Search and the longer
// topic list come back once there are more posts than this.
const SEARCH_FROM = 12;
const TOPIC_COUNT = posts.length > SEARCH_FROM ? 8 : 4;

/** "EN · FI · AR" — the languages a post is written in. */
const languageCodes = (post: Post) => postLocales(post).map((code) => code.toUpperCase());

export default function ClientBlogPage() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();

  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const showSearch = posts.length > SEARCH_FROM;

  const topTopics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, TOPIC_COUNT);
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
    <main id="main-content" className="min-h-screen pt-10 lg:pt-36 pb-20 bg-background text-foreground" role="main">
      <div className="container mx-auto px-4 max-w-6xl space-y-12">
        {/* Editorial Masthead */}
        <header className="max-w-3xl space-y-3">
          <p className="editorial-kicker">{t('blogPage.kicker')}</p>
          <h1 className="type-h1">{t('blogPage.title')}</h1>
          <p className="type-lead measure-lead text-[var(--muted-foreground)]">
            {t('blogPage.description')}
          </p>
        </header>

        {/* Topics, and search once the archive is large enough to need it */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="group"
            aria-label={t('blogPage.topics')}
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
          >
            <Button
              variant={selectedTopic === null ? 'primary' : 'tertiary'}
              size="sm"
              aria-pressed={selectedTopic === null}
              onClick={() => setSelectedTopic(null)}
              className="rounded-xl shrink-0"
            >
              <span>{t('blogPage.allTopics')}</span>
              <span className="type-ui-data opacity-75">{posts.length}</span>
            </Button>
            {topTopics.map(([topic, count]) => (
              <Button
                key={topic}
                variant={selectedTopic === topic ? 'primary' : 'tertiary'}
                size="sm"
                aria-pressed={selectedTopic === topic}
                onClick={() => setSelectedTopic(topic === selectedTopic ? null : topic)}
                className="rounded-xl shrink-0"
              >
                <span>{topicLabel(topic, locale)}</span>
                <span className="type-ui-data opacity-75">{count}</span>
              </Button>
            ))}
          </div>

          {showSearch && (
            <div className="w-full lg:w-72 shrink-0">
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
              />
            </div>
          )}
        </div>

        {/* Featured article */}
        {leadPost && (() => {
          const copy = postCopy(leadPost, locale);
          const narration = leadPost.audio ? getAudioBySlug(leadPost.audio) : null;
          const isLeadAudioPlaying = currentTrack?.id === leadPost.slug && isPlaying;
          const languages = languageCodes(leadPost);

          return (
            <section className="surface-panel rounded-3xl max-sm:rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border-[var(--border-strong)]">
              <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-96 bg-[var(--surface-2)]">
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
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="editorial-kicker">{t('blogPage.leadBadge')}</span>
                    <span className="type-micro nums-tabular text-[var(--muted-foreground)]">
                      {readingTimeLabel(t, leadPost.readingMinutes)}
                    </span>
                    <span
                      className="type-micro text-[var(--muted-foreground)]"
                      title={t('blogPage.languages', { languages: languages.join(', ') })}
                    >
                      {languages.join(' · ')}
                    </span>
                  </div>

                  <Link href={localizePath(`/blog/${leadPost.slug}`, locale)} className="block group">
                    <h2 className="type-h2 group-hover:text-[var(--primary)] transition-colors">
                      {copy.title}
                    </h2>
                  </Link>

                  <p className="type-body text-[var(--muted-foreground)] measure-lead line-clamp-3">
                    {copy.description}
                  </p>

                  <ul className="flex flex-wrap gap-1.5 pt-1" aria-label={t('blog.aria.tags')}>
                    {leadPost.tags.slice(0, 4).map((tag) => (
                      <li
                        key={tag}
                        className="type-micro px-2.5 py-1 rounded-lg surface-elevated text-[var(--muted-foreground)]"
                      >
                        {topicLabel(tag, locale)}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                  <Link
                    href={localizePath(`/blog/${leadPost.slug}`, locale)}
                    className="ds-btn ds-btn--primary inline-flex items-center gap-2 h-11 px-5 rounded-xl [background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] type-ui-label font-semibold shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <span>{t('blogPage.readArticle')}</span>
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
                          subtitle: `${leadPost.author} · ${t('blog.audioVersion')}`,
                          src: narration.filePath,
                          slug: narration.slug,
                          durationLabel: narration.duration,
                        })
                      }
                      leftIcon={<Icon name={isLeadAudioPlaying ? 'stop' : 'play_arrow'} size="xs" />}
                      className="rounded-xl"
                    >
                      <span>{isLeadAudioPlaying ? t('blogPage.pause') : t('blogPage.listen')}</span>
                      <span className="type-ui-data opacity-75">{narration.duration}</span>
                    </Button>
                  )}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Remaining articles */}
        <AnimatePresence mode="wait">
          {filteredPosts.length === 0 ? (
            <div className="surface-panel rounded-2xl p-12 text-center type-body-sm text-[var(--muted-foreground)]">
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
                        languages: languageCodes(post),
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
