'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { localizePath } from '@/i18n';
import { formatDate, toISOString } from '@/utils/dateUtils';

interface BlogPostHeaderProps {
  title: string;
  description: string;
  publishedDate: string;
  readTime: string;
  author: string;
  tags: string[];
  image: string;
  slug?: string;
  /** The audio item that narrates this post, when there is one. */
  narration?: { src: string; duration?: string; slug: string };
}

export default function BlogPostHeader({
  title,
  description,
  publishedDate,
  readTime,
  author,
  tags,
  image,
  slug,
  narration,
}: BlogPostHeaderProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();

  const displayDate = formatDate(publishedDate, locale);
  const isoDate = toISOString(publishedDate);
  const isThisAudioPlaying = Boolean(slug && currentTrack?.id === slug && isPlaying);

  return (
    <header className="mb-10 space-y-6" role="banner">
      <nav aria-label={t('blog.aria.breadcrumb')}>
        <Link
          href={localizePath('/blog', locale)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
        >
          <Icon name="arrow_back" size="xs" className="rtl-mirror" />
          <span>{t('blog.back')}</span>
        </Link>
      </nav>

      <div className="flex flex-wrap gap-2" role="list" aria-label={t('blog.aria.tags')}>
        {tags.slice(0, 5).map((tag) => (
          <span
            key={tag}
            role="listitem"
            className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]"
          >
            {tag}
          </span>
        ))}
      </div>

      <h1
        id="blog-title"
        tabIndex={-1}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-[var(--foreground)]"
      >
        {title}
      </h1>

      <p className="text-lg sm:text-xl text-[var(--muted-foreground)] leading-relaxed" role="doc-subtitle">
        {description}
      </p>

      {/* Author, Date, Read Time & Persistent Audio Handoff */}
      <div className="surface-panel rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[var(--muted-foreground)]">
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[var(--border-subtle)]">
              <Image
                src="/images/me/ali.png"
                alt={`${t('blog.aria.authorPhoto')} ${author}`}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <span className="font-semibold text-[var(--foreground)]" role="doc-author">
              {author}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="calendar_today" size="xs" tone="primary" />
            <time dateTime={isoDate}>{displayDate}</time>
          </span>
          {readTime && (
            <span className="inline-flex items-center gap-1.5 font-mono-tabular">
              <Icon name="schedule" size="xs" tone="primary" />
              <span>{readTime}</span>
            </span>
          )}
        </div>

        {narration && slug && (
          <Button
            variant={isThisAudioPlaying ? 'primary' : 'secondary'}
            size="sm"
            onClick={() =>
              playTrack({
                id: slug,
                title,
                subtitle: `${author} · ${t('blog.audioEssay')}`,
                src: narration.src,
                slug: narration.slug,
                durationLabel: narration.duration,
              })
            }
            leftIcon={<Icon name={isThisAudioPlaying ? 'stop' : 'play_arrow'} size="xs" />}
            className="rounded-xl shrink-0"
          >
            <span>{isThisAudioPlaying ? t('blog.pauseNarration') : t('blog.listenNarration')}</span>
            <span className="font-mono-tabular type-micro opacity-80">{narration.duration}</span>
          </Button>
        )}
      </div>

      {/* Cover Image */}
      {image && (
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-2)] shadow-lg">
          <Image
            src={image}
            alt={`${t('blog.aria.featuredImageFor')} ${title}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 860px"
            className="object-cover"
          />
        </div>
      )}
    </header>
  );
}
