'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { isPostTranslated, postCopy } from '@/content/blog';
import type { Post } from '@/content/schema';
import { localizePath } from '@/i18n';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';
import ArticleFacts from './ArticleFacts';
import Hung from './Hung';
import { longestWord } from '@/utils/title-size';
import { Colon, splitTitle } from './title';
import './blog.css';

/**
 * One article on the wall: its name set large, what it claims, the facts, and its picture in a
 * small frame that comes nearer when you point at it. The whole of it leads to the article.
 * `large` hangs the picture above the words, for two of them side by side.
 */
export default function ArticleRow({ post, as: Heading = 'h2', large = false }: { post: Post; as?: 'h2' | 'h3'; large?: boolean }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent } = useAnalyticsTracking();
  const copy = postCopy(post, locale);
  const { name, claim } = splitTitle(copy.title);
  const own = isPostTranslated(post, locale) ? {} : { lang: 'en', dir: 'ltr' as const };

  return (
    <article className={`wall-article ${large ? 'wall-article--large' : ''}`}>
      <div className="wall-article-words">
        <Heading id={`blog-title-${post.slug}`} className="wall-article-name" style={{ fontSize: `min(var(--size), calc(100cqi / ${longestWord(name).toFixed(2)}))` }}>
          <Link
            href={localizePath(`/blog/${post.slug}`, locale)}
            onClick={() => trackEvent('blog_card_click', 'blog', `standard_${post.slug}_${post.tags[0] || 'uncategorized'}`)}
          >
            <bdi {...own}>{name}</bdi>
            {claim && (
              <>
                <Colon />
                <span className="wall-article-claim">
                  <bdi {...own}>{claim}</bdi>
                </span>
              </>
            )}
          </Link>
        </Heading>
        <ArticleFacts post={post} locale={locale} t={t} />
      </div>
      <Hung src={post.image} sizes={large ? '(max-width: 767px) 90vw, 40vw' : '384px'} className="wall-article-picture" />
    </article>
  );
}
