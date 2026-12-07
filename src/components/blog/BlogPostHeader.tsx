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
import { topicLabel } from '@/content/blog/topics';

interface BlogPostHeaderProps {
  title: string;
  description: string;
  publishedDate: string;
  readTime: string;
  author: string;
  tags: string[];
  image: string;
  /** Credit line for the cover image. */
  imageCredit?: string;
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
  imageCredit,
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
    <header className="mb-10 space-y-6">
      <nav aria-label={t('blog.aria.breadcrumb')}>
        <Link
          href={localizePath('/blog', locale)}
          className="inline-flex items-center gap-2 max-md:min-h-11 type-ui-label text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
        >
          <Icon name="arrow_back" size="xs" className="rtl-mirror" />
          <span>{t('blog.back')}</span>
        </Link>
      </nav>

      <ul className="flex flex-wrap gap-2" aria-label={t('blog.aria.tags')}>
        {tags.slice(0, 5).map((tag) => (
          <li
            key={tag}
            className="type-micro px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]"
          >
            {topicLabel(tag, locale)}
          </li>
        ))}
      </ul>

      <h1 id="blog-title" tabIndex={-1} className="type-h1 text-[var(--foreground)] focus:outline-none">
        {title}
      </h1>

      <p className="type-lead measure-reading text-[var(--muted-foreground)]" role="doc-subtitle">
        {description}
      </p>

      {/* Author, Date, Read Time & Persistent Audio Handoff */}
      <div className="surface-panel rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 type-ui-label text-[var(--muted-foreground)]">
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[var(--border-subtle)]">
              <Image
                src="/images/me/ali-160.webp"
                alt={`${t('blog.aria.authorPhoto')} ${author}`}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <span className="font-semibold text-[var(--foreground)]">
              {author}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 nums-tabular">
            <Icon name="calendar_today" size="xs" tone="primary" />
            <time dateTime={isoDate}>{displayDate}</time>
          </span>
          {readTime && (
            <span className="inline-flex items-center gap-1.5 nums-tabular">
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
                subtitle: `${author} · ${t('blog.audioVersion')}`,
                src: narration.src,
                slug: narration.slug,
                durationLabel: narration.duration,
              })
            }
            leftIcon={<Icon name={isThisAudioPlaying ? 'stop' : 'play_arrow'} size="xs" />}
            className="rounded-xl shrink-0"
          >
            <span>{isThisAudioPlaying ? t('blog.pauseNarration') : t('blog.listenNarration')}</span>
            <span className="type-ui-data opacity-80">{narration.duration}</span>
          </Button>
        )}
      </div>

      {/* Cover Image */}
      {image && (
        <figure className="space-y-2">
          <div className="relative aspect-[16/9] w-full rounded-3xl max-sm:rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-2)]">
            <Image
              src={image}
              alt={`${t('blog.aria.featuredImageFor')} ${title}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 860px"
              className="object-cover"
            />
          </div>
          {imageCredit && (
            <figcaption className="type-caption text-[var(--muted-foreground)]">{imageCredit}</figcaption>
          )}
        </figure>
      )}
    </header>
  );
}
