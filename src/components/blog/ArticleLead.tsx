'use client';

import React from 'react';
import Link from 'next/link';
import ArrowLink from '@/components/ui/ArrowLink';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { getAudioBySlug } from '@/content/audio';
import { isPostTranslated, postCopy } from '@/content/blog';
import type { Post } from '@/content/schema';
import { localizePath } from '@/i18n';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';
import ArticleFacts from './ArticleFacts';
import NarrationButton from './NarrationButton';
import Pane from './Pane';
import { Colon, splitTitle } from './title';

/** What the picture and the words of the newest article share. */
function useArticle(post: Post) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent } = useAnalyticsTracking();
  return {
    locale,
    t,
    copy: postCopy(post, locale),
    href: localizePath(`/blog/${post.slug}`, locale),
    track: () => trackEvent('blog_card_click', 'blog', `featured_${post.slug}_${post.tags[0] || 'uncategorized'}`),
  };
}

/** The window of the newest article: its picture, behind the wall. It leads where the words below it lead. */
export function LeadWindow({ post }: { post: Post }) {
  const { href, track } = useArticle(post);
  return (
    <Link href={href} onClick={track} tabIndex={-1} aria-hidden="true" className="blog-window">
      <Pane src={post.image} priority sizes="(max-width: 1023px) 96vw, 56vw" />
    </Link>
  );
}

/** Its name and what to do with it, in the light that falls from the window. */
export default function ArticleLead({ post }: { post: Post }) {
  const { locale, t, copy, href, track } = useArticle(post);
  const { name, claim } = splitTitle(copy.title);
  const narration = post.audio ? getAudioBySlug(post.audio) : null;
  const own = isPostTranslated(post, locale) ? {} : { lang: 'en', dir: 'ltr' as const };

  return (
    <article className="blog-lead" aria-labelledby={`blog-title-${post.slug}`}>
      <h2 id={`blog-title-${post.slug}`}>
        <Link href={href} onClick={track}>
          <bdi {...own} className="blog-lead-name">
            {name}
          </bdi>
          {claim && (
            <>
              <Colon />
              <bdi {...own} className="type-lead">
                {claim}
              </bdi>
            </>
          )}
        </Link>
      </h2>
      {!claim && (
        <p {...own} className="type-body">
          {copy.description}
        </p>
      )}
      <ArticleFacts post={post} locale={locale} t={t} />
      <div className="blog-lead-ways">
        <ArrowLink href={href} onClick={track}>
          {t('blogPage.readArticle')}
        </ArrowLink>
        {narration && (
          <NarrationButton
            track={{
              id: post.slug,
              title: copy.title,
              subtitle: `${post.author} · ${t('blog.audioVersion')}`,
              src: narration.filePath,
              slug: narration.slug,
              durationLabel: narration.duration,
            }}
            playLabel={t('blogPage.listen')}
            pauseLabel={t('blogPage.pause')}
          />
        )}
      </div>
    </article>
  );
}
