import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { audioLibrary, getAudioBySlug } from '@/content/audio';
import { leadPost, postCopy, posts } from '@/content/blog';
import { topicLabel } from '@/content/blog/topics';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { localizePath } from '@/i18n';
import { readingTimeLabel } from '@/utils/readingTime';
import { getTranslation } from '@/utils/translations';
import FeaturedAudioButton from './FeaturedAudioButton';
import SectionHead from './SectionHead';

/**
 * The article that leads the blog also leads here, with its narration when it
 * has one; otherwise the audio card falls back to a featured audio item.
 */
export default function Writing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const t = (key: string, values?: Record<string, string | number>) => getTranslation(locale, key, values);
  const post = leadPost(posts);
  const postText = post ? postCopy(post, locale) : null;
  const narration = post?.audio ? getAudioBySlug(post.audio) : null;
  // A narration plays under the post's id, so Home, the blog and the article share one state.
  const trackId = post && narration ? post.slug : null;
  const audio = narration ?? audioLibrary.find((item) => item.featured) ?? audioLibrary[0];
  const audioTitle = narration && postText ? postText.title : audio.title;

  return (
    <section id="podcast" className="container mx-auto px-4 max-w-6xl py-16 md:py-24">
      <SectionHead kicker={copy.editorialKicker} title={copy.editorialTitle} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {post && postText && (
          <div className="lg:col-span-7 surface-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="type-micro nums-tabular text-[var(--primary)]">
                {copy.featuredArticleBadge} · {readingTimeLabel(t, post.readingMinutes)}
              </span>
              <h3 className="type-h3">{postText.title}</h3>
              <p className="type-body text-[var(--muted-foreground)] measure-reading">
                {postText.description}
              </p>
              <div className="type-micro text-[var(--muted-foreground)] pt-1">
                {post.tags
                  .slice(0, 3)
                  .map((tag) => topicLabel(tag, locale))
                  .join(' · ')}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <Link
                href={localizePath(`/blog/${post.slug}`, locale)}
                className="inline-flex items-center gap-2 max-md:min-h-11 type-body-sm font-semibold text-[var(--primary)] hover:underline"
              >
                <span>{copy.featuredArticleCta}</span>
                <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
              </Link>
              <Link
                href={localizePath('/blog', locale)}
                className="inline-flex items-center max-md:min-h-11 type-micro font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              >
                {copy.allArticlesCta}
              </Link>
            </div>
          </div>
        )}

        <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 [background:var(--gradient-cosmic)] text-[var(--text-on-cosmic)] shadow-xl flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="type-micro font-semibold px-2.5 py-1 rounded-full bg-white/15">
                {copy.featuredAudioBadge}
              </span>
              <span className="type-micro nums-tabular text-white/85">
                {audio.duration}
              </span>
            </div>
            <h3 className="type-h3 text-white">{audioTitle}</h3>
            <p className="type-body-sm text-white/85">
              {copy.featuredAudioDesc}
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-white/15 flex flex-wrap items-center gap-3">
            <FeaturedAudioButton
              track={{
                id: trackId ?? audio.id,
                title: audioTitle,
                subtitle: `${audio.author} · ${t('blog.audioVersion')}`,
                src: audio.filePath,
                slug: audio.slug,
                durationLabel: audio.duration,
              }}
              playLabel={copy.playAudioCta}
              pauseLabel={copy.pauseAudioCta}
            />

            <Link
              href={localizePath('/audio', locale)}
              className="inline-flex items-center gap-1.5 type-micro font-semibold text-white/90 hover:text-white underline-offset-4 hover:underline"
            >
              <span>{copy.openAudioStudioCta}</span>
              <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
