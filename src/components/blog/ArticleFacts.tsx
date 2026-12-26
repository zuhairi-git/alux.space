import React from 'react';
import { postLocales } from '@/content/blog';
import type { Post } from '@/content/schema';
import { formatDate, toISOString } from '@/utils/dateUtils';
import { readingTimeLabel } from '@/utils/readingTime';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** The quiet line under the name of an article: when, how long, in which languages. */
export default function ArticleFacts({ post, locale, t }: { post: Post; locale: string; t: Translate }) {
  const languages = postLocales(post).map((code) => code.toUpperCase()).join(', ');

  return (
    <p className="article-facts nums-tabular">
      <time dateTime={toISOString(post.date)}>{formatDate(post.date, locale)}</time>
      <span>{readingTimeLabel(t, post.readingMinutes)}</span>
      <span title={t('blogPage.languages', { languages })}>{languages}</span>
    </p>
  );
}
