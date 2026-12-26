'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ROW_LINK } from '@/components/ui/row-link';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { isPostTranslated, postCopy } from '@/content/blog';
import type { Post } from '@/content/schema';
import { localizePath } from '@/i18n';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';
import ArticleFacts from './ArticleFacts';
import { fitTitle } from '@/utils/title-size';
import { Colon, splitTitle } from './title';

/**
 * ArticleRow — one article in an index: its title set large, a slit of its
 * picture, what it claims (or is about), and the facts. The whole row leads to
 * the article. Goes in a `ruled-list`, which draws the lines between rows.
 */
export default function ArticleRow({ post, as: Heading = 'h2' }: { post: Post; as?: 'h2' | 'h3' }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent } = useAnalyticsTracking();
  const copy = postCopy(post, locale);
  const { name, claim } = splitTitle(copy.title);
  const own = isPostTranslated(post, locale) ? {} : { lang: 'en', dir: 'ltr' as const };

  return (
    <div className="group relative px-page grid grid-cols-[minmax(0,1fr)_6rem] items-center gap-x-4 sm:grid-cols-[minmax(0,1fr)_9rem] lg:grid-cols-[minmax(0,44fr)_minmax(0,13fr)_minmax(0,20fr)_minmax(0,23fr)] lg:gap-x-6">
      <Heading
        id={`blog-title-${post.slug}`}
        className="pt-3 pb-1 lg:col-start-1 lg:col-span-3 lg:row-start-1 lg:grid lg:grid-cols-subgrid lg:py-4"
      >
        <Link
          href={localizePath(`/blog/${post.slug}`, locale)}
          onClick={() => trackEvent('blog_card_click', 'blog', `standard_${post.slug}_${post.tags[0] || 'uncategorized'}`)}
          className={`${ROW_LINK} lg:col-span-3 lg:grid lg:grid-cols-subgrid lg:items-center`}
        >
          <span className="@container block">
            <span className="block type-h2" style={fitTitle(name, 'h2')}>
              <bdi {...own} className="mark-sweep">
                {name}
              </bdi>
            </span>
          </span>
          {claim && (
            <>
              <Colon />
              <span className="mt-1 block type-body-sm font-normal lg:col-start-3 lg:mt-0 lg:type-body">
                <bdi {...own}>{claim}</bdi>
              </span>
            </>
          )}
        </Link>
      </Heading>

      {!claim && (
        <p className="max-lg:hidden type-body-sm lg:col-start-3 lg:row-start-1">
          <bdi {...own} className="line-clamp-3">{copy.description}</bdi>
        </p>
      )}

      <div className="relative col-start-2 row-span-2 row-start-1 self-stretch bg-fill lg:row-end-2">
        <Image src={post.image} alt="" fill sizes="(max-width: 1024px) 144px, 13vw" className="object-cover" />
      </div>

      <ArticleFacts
        post={post}
        locale={locale}
        t={t}
        className="pt-1 pb-4 lg:col-start-4 lg:row-start-1 lg:py-4"
      />
    </div>
  );
}
