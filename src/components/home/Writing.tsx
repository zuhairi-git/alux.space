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

/** The article that leads the blog, to read or to hear. */
export default function Writing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const lead = leadPost(posts);
  if (!lead) return null;
  const narration = lead.audio ? getAudioBySlug(lead.audio) : null;
  const { title } = postCopy(lead, locale);

  return (
    <section id="writing" aria-labelledby="writing-title" className="home-section home-writing">
      <h2 id="writing-title" className="home-lead">
        {copy.editorialTitle}
      </h2>
      <article>
        <h3 className="home-article">
          <Link href={localizePath(`/blog/${lead.slug}`, locale)}>
            <bdi {...(isPostTranslated(lead, locale) ? {} : { lang: 'en', dir: 'ltr' })}>{title}</bdi>
          </Link>
        </h3>
        <div className="home-listen">
          <time className="home-quiet" dateTime={toISOString(lead.date)}>
            {formatDate(lead.date, locale)}
          </time>
          {narration && (
            <NarrationButton
              track={{
                id: lead.slug,
                title,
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
        </div>
      </article>
      <div className="home-onward">
        <ArrowLink href={localizePath('/blog', locale)}>{copy.allArticlesCta}</ArrowLink>
        <ArrowLink href={localizePath('/audio', locale)}>{copy.openAudioStudioCta}</ArrowLink>
      </div>
    </section>
  );
}
