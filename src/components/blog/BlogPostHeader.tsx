'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { isPostTranslated, postCopy } from '@/content/blog';
import { topicLabel } from '@/content/blog/topics';
import type { AudioItem, Post } from '@/content/schema';
import { localizePath } from '@/i18n';
import { formatDate, toISOString } from '@/utils/dateUtils';
import { readingTimeLabel } from '@/utils/readingTime';
import NarrationButton from './NarrationButton';
import ReadingHeader from './ReadingHeader';

/** The opening of an article: title, author and date, narration, description and cover. */
export default function BlogPostHeader({
  post,
  narration,
}: {
  post: Post;
  /** The audio item that narrates this post, when there is one. */
  narration: AudioItem | null;
}) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const copy = postCopy(post, locale);
  const translated = isPostTranslated(post, locale);

  return (
    <ReadingHeader
      back={{ href: localizePath('/blog', locale), label: t('blog.back'), navLabel: t('blog.aria.breadcrumb') }}
      notice={translated ? undefined : t('blog.fallbackNotice')}
      title={copy.title}
      mark={copy.mark}
      titleId="blog-title"
      lang={translated ? undefined : 'en'}
      facts={[
        post.author,
        <time key="date" dateTime={toISOString(post.date)}>
          {formatDate(post.date, locale)}
        </time>,
        readingTimeLabel(t, post.readingMinutes),
      ]}
      action={
        narration && (
          <NarrationButton
            track={{
              id: post.slug,
              title: copy.title,
              subtitle: `${post.author} · ${t('blog.audioVersion')}`,
              src: narration.filePath,
              slug: narration.slug,
              durationLabel: narration.duration,
            }}
            playLabel={t('blog.listenNarration')}
            pauseLabel={t('blog.pauseNarration')}
          />
        )
      }
      description={copy.description}
      image={{ src: post.image, alt: `${t('blog.aria.featuredImageFor')} ${copy.title}`, credit: post.imageCredit }}
    >
      <ul aria-label={t('blog.aria.tags')} className="flex flex-wrap gap-x-6 gap-y-1 type-body-sm">
        {post.tags.slice(0, 5).map((tag) => (
          <li key={tag}>{topicLabel(tag, locale)}</li>
        ))}
      </ul>
    </ReadingHeader>
  );
}
