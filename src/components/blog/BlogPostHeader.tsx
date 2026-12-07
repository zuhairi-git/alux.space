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
}

const AUDIO_MAP: Record<string, { src: string; duration: string; audioSlug: string }> = {
  'primitive-human': {
    src: '/audio/blog/embracing-the-era-of-ai-en.mp3',
    duration: '08:45',
    audioSlug: 'embracing-ai-era',
  },
  'sharpened-by-machine': {
    src: '/audio/blog/Sharpened-by-the-Machine_ AI-and-Human-Development.mp3',
    duration: '12:15',
    audioSlug: 'sharpened-by-machine',
  },
};

export default function BlogPostHeader({
  title,
  description,
  publishedDate,
  readTime,
  author,
  tags,
  image,
  slug,
}: BlogPostHeaderProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();

  const displayDate = formatDate(publishedDate, locale);
  const isoDate = toISOString(publishedDate);
  const audioMeta = slug ? AUDIO_MAP[slug] : undefined;
  const isThisAudioPlaying = Boolean(slug && currentTrack?.id === slug && isPlaying);

  const backLabel =
    locale === 'fi'
      ? 'Takaisin kirjoituksiin'
      : locale === 'ar'
      ? 'العودة إلى جميع المقالات'
      : 'Back to all essays';

  const listenLabel =
    locale === 'fi'
      ? 'Kuuntele artikkeli minisoittimessa'
      : locale === 'ar'
      ? 'استمع إلى السرد الصوتي للمقال'
      : 'Listen to Audio Narration';

  const pauseLabel =
    locale === 'fi' ? 'Keskeytä äänentoisto' : locale === 'ar' ? 'إيقاف مؤقت' : 'Pause Narration';

  return (
    <header className="mb-10 space-y-6" role="banner">
      <nav aria-label={t('blog.aria.breadcrumb')}>
        <Link
          href={localizePath('/blog', locale)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
        >
          <Icon name="arrow_back" size="xs" className="rtl-mirror" />
          <span>{backLabel}</span>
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
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-[var(--foreground)]"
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

        {audioMeta && slug && (
          <Button
            variant={isThisAudioPlaying ? 'primary' : 'secondary'}
            size="sm"
            onClick={() =>
              playTrack({
                id: slug,
                title,
                subtitle: `${author} · Audio Essay`,
                src: audioMeta.src,
                slug: audioMeta.audioSlug,
                durationLabel: audioMeta.duration,
              })
            }
            leftIcon={<Icon name={isThisAudioPlaying ? 'stop' : 'play_arrow'} size="xs" />}
            className="rounded-xl shrink-0"
          >
            <span>{isThisAudioPlaying ? pauseLabel : listenLabel}</span>
            <span className="font-mono-tabular text-[11px] opacity-80">{audioMeta.duration}</span>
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
