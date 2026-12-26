'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ROW_LINK } from '@/components/ui/row-link';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { getAudioBySlug } from '@/content/audio';
import { isPostTranslated, postCopy } from '@/content/blog';
import type { Post } from '@/content/schema';
import { localizePath } from '@/i18n';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';
import ArticleFacts from './ArticleFacts';
import NarrationButton from './NarrationButton';
import { Colon, splitTitle } from './title';

/** The article that leads the index: the one open row, highlighted, with its picture. */
export default function ArticleLead({ post }: { post: Post }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { trackEvent } = useAnalyticsTracking();
  const copy = postCopy(post, locale);
  const { name, claim } = splitTitle(copy.title);
  const narration = post.audio ? getAudioBySlug(post.audio) : null;
  const href = localizePath(`/blog/${post.slug}`, locale);
  const own = isPostTranslated(post, locale) ? {} : { lang: 'en', dir: 'ltr' as const };
  const track = () => trackEvent('blog_card_click', 'blog', `featured_${post.slug}_${post.tags[0] || 'uncategorized'}`);

  return (
    <div>
      <div
        data-marked="true"
        className="mark-fill [--focus-ring:var(--mark-ink)] relative px-page py-4 grid items-center gap-x-6 gap-y-3 lg:grid-cols-[minmax(0,77fr)_minmax(0,23fr)]"
      >
        <h2 id={`blog-title-${post.slug}`}>
          <Link
            href={href}
            onClick={track}
            className={`${ROW_LINK} flex flex-wrap items-baseline gap-x-8 gap-y-1`}
          >
            <bdi {...own} className="type-h2">{name}</bdi>
            {claim && (
              <>
                <Colon />
                <bdi {...own} className="type-lead">{claim}</bdi>
              </>
            )}
          </Link>
        </h2>
        <ArticleFacts post={post} locale={locale} t={t} />
      </div>

      <div className="rule-t grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="px-page py-7 lg:py-9 flex flex-col justify-between gap-8 max-lg:order-last">
          <p {...own} className="type-h3 font-normal text-pretty">{copy.description}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href={href} onClick={track} className="link inline-block py-1.5 type-h3 font-semibold">
              {t('blogPage.readArticle')}
            </Link>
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
        </div>
        <Link
          href={href}
          onClick={track}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-[16/10] bg-fill max-lg:border-b lg:border-s border-[var(--border-strong)]"
        >
          <Image src={post.image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 62vw" className="object-cover" />
        </Link>
      </div>
    </div>
  );
}
