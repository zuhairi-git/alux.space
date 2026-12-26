'use client';

import React, { type CSSProperties } from 'react';
import Image from 'next/image';
import ArrowLink from '@/components/ui/ArrowLink';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { isPostTranslated, postCopy } from '@/content/blog';
import type { Post } from '@/content/schema';
import { localizePath } from '@/i18n';
import { formatDate, toISOString } from '@/utils/dateUtils';
import { readingTimeLabel } from '@/utils/readingTime';
import { fitTitle, longestWord } from '@/utils/title-size';
import Pane from './Pane';
import { Colon, splitTitle, withMark } from './title';
import './reading.css';

/** Pictures less wide than this stand beside the title, whole. Wider ones lie under it. */
const UPRIGHT = 1.3;

/**
 * The opening of an article: the title on the wall and its picture in a window. The picture of
 * most articles is wide, and the window with it. A screenshot or a drawing has to be seen
 * whole, so its window takes its shape and stands beside the title.
 */
export default function BlogPostHeader({ post, shape }: { post: Post; shape: number }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const copy = postCopy(post, locale);
  const translated = isPostTranslated(post, locale);
  const { name, claim } = splitTitle(copy.title);
  const upright = shape < UPRIGHT;
  // A Latin title on a right-to-left page keeps its own order and the page's alignment.
  const own = translated ? {} : { lang: 'en', dir: 'ltr' as const };
  // On one line when there is room for it. A space is as wide as an i.
  const line = 100 / longestWord(name.replace(/\s+/g, 'i'));
  const size: CSSProperties = upright
    ? fitTitle(name, 'display')
    : { fontSize: `min(max(var(--type-h1-size), min(var(--type-title-size), ${line.toFixed(2)}cqi)), calc(100cqi / ${longestWord(name).toFixed(2)}))` };

  return (
    <header className={`reading-top read-boards ${upright ? 'reading-top--upright' : ''}`} data-under-header="">
      <div className="reading-title">
        <div className="reading-back">
          <nav aria-label={t('blog.aria.breadcrumb')}>
            <ArrowLink back href={localizePath('/blog', locale)} className="type-body-sm">
              {t('blog.back')}
            </ArrowLink>
          </nav>
          {!translated && <p className="type-body-sm">{t('blog.fallbackNotice')}</p>}
        </div>
        <h1 id="blog-title" tabIndex={-1}>
          <span className="reading-name type-display" style={size}>
            <bdi {...own}>{withMark(name, copy.mark)}</bdi>
          </span>
          {claim && (
            <>
              <Colon />
              <span className="reading-claim type-h2">
                <bdi {...own}>{withMark(claim, copy.mark)}</bdi>
              </span>
            </>
          )}
        </h1>
        <p className="reading-facts nums-tabular">
          <span>{post.author}</span>
          <time dateTime={toISOString(post.date)}>{formatDate(post.date, locale)}</time>
          <span>{readingTimeLabel(t, post.readingMinutes)}</span>
        </p>
      </div>
      <figure className="reading-window" style={{ '--shape': shape.toFixed(3) } as CSSProperties}>
        <Pane
          src={post.image}
          alt={`${t('blog.aria.featuredImageFor')} ${copy.title}`}
          priority
          sizes={upright ? '(max-width: 1023px) 96vw, 40vw' : '96vw'}
        />
        {post.imageCredit && <figcaption>{post.imageCredit}</figcaption>}
        {/* What falls in lies on the wall below it, over the first lines. */}
        <span className="reading-fall" aria-hidden="true">
          <Image src={post.image} alt="" fill sizes="96px" />
        </span>
      </figure>
    </header>
  );
}
