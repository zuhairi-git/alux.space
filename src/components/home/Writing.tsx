import React from 'react';
import Link from 'next/link';
import NarrationButton from '@/components/blog/NarrationButton';
import ArrowLink from '@/components/ui/ArrowLink';
import { getAudioBySlug } from '@/content/audio';
import { isPostTranslated, leadPost, postCopy, posts } from '@/content/blog';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { localizePath } from '@/i18n';
import { formatDate, toISOString } from '@/utils/dateUtils';
import { getTranslation } from '@/utils/translations';

/** How many articles hang here, with the one that leads the blog. */
const COUNT = 4;

/** The latest articles: a title and a date each, and the voice of the one that leads the blog. */
export default function Writing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const lead = leadPost(posts);
  if (!lead) return null;
  const narration = lead.audio ? getAudioBySlug(lead.audio) : null;
  const shown = [lead, ...posts.filter((post) => post !== lead)].slice(0, COUNT);

  return (
    <div className="home-chapter home-writing">
      <h3 className="home-heading">{copy.editorialTitle}</h3>
      <div>
        <ul>
          {shown.map((post) => (
            <li key={post.slug}>
              <Link href={localizePath(`/blog/${post.slug}`, locale)}>
                <h4>
                  <bdi {...(isPostTranslated(post, locale) ? {} : { lang: 'en', dir: 'ltr' })}>{postCopy(post, locale).title}</bdi>
                </h4>
                <time dateTime={toISOString(post.date)}>{formatDate(post.date, locale)}</time>
              </Link>
            </li>
          ))}
        </ul>
        <div className="home-onward">
          {narration && (
            <NarrationButton
              track={{
                id: lead.slug,
                title: postCopy(lead, locale).title,
                subtitle: `${lead.author} · ${getTranslation(locale, 'blog.audioVersion')}`,
                src: narration.filePath,
                slug: narration.slug,
                durationLabel: narration.duration,
              }}
              playLabel={copy.playAudioCta}
              pauseLabel={copy.pauseAudioCta}
              event={['home_audio_toggle', 'audio', narration.slug]}
            />
          )}
          <ArrowLink href={localizePath('/blog', locale)}>{copy.allArticlesCta}</ArrowLink>
          <ArrowLink href={localizePath('/audio', locale)}>{copy.openAudioStudioCta}</ArrowLink>
        </div>
      </div>
    </div>
  );
}
