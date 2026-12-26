import React from 'react';
import { postLocales } from '@/content/blog';
import { topicLabel } from '@/content/blog/topics';
import type { Post } from '@/content/schema';
import { formatDate, toISOString } from '@/utils/dateUtils';
import { readingTimeLabel } from '@/utils/readingTime';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** The quiet end of an index row: when, how long, about what, in which languages. */
export default function ArticleFacts({
  post,
  locale,
  t,
  className = '',
}: {
  post: Post;
  locale: string;
  t: Translate;
  className?: string;
}) {
  const languages = postLocales(post).map((code) => code.toUpperCase());

  return (
    <div
      className={`flex flex-wrap gap-x-4 type-body-sm nums-tabular lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:gap-x-3 ${className}`}
    >
      {/* Two columns of two lines; on a narrow screen, one run of four facts. */}
      <div className="contents lg:block">
        <time dateTime={toISOString(post.date)} className="lg:block">
          {formatDate(post.date, locale)}
        </time>
        <span className="lg:block">{readingTimeLabel(t, post.readingMinutes)}</span>
      </div>
      <div className="contents lg:block">
        <span className="lg:block">{topicLabel(post.tags[0], locale)}</span>
        <span className="lg:block" title={t('blogPage.languages', { languages: languages.join(', ') })}>
          {languages.join(', ')}
        </span>
      </div>
    </div>
  );
}
