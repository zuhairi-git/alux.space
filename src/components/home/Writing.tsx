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
import Passing from './Passing';

/** Stop 7. The article that leads the blog, on the open sky, to read or to hear. */
export default function Writing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const lead = leadPost(posts);
  if (!lead) return null;
  const narration = lead.audio ? getAudioBySlug(lead.audio) : null;
  const { title } = postCopy(lead, locale);

  return (
    <Passing
      name="writing"
      marker={getTranslation(locale, 'nav.blog')}
      heading={<h2 className="home-eyebrow">{copy.editorialTitle}</h2>}
      items={[
        <React.Fragment key="only">
          <h3 className="home-said">
            <Link href={localizePath(`/blog/${lead.slug}`, locale)}>
              <bdi {...(isPostTranslated(lead, locale) ? {} : { lang: 'en', dir: 'ltr' })}>{title}</bdi>
            </Link>
          </h3>
          <time className="home-with" dateTime={toISOString(lead.date)}>
            {formatDate(lead.date, locale)}
          </time>
          <div className="home-onward">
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
            <ArrowLink href={localizePath('/blog', locale)}>{copy.allArticlesCta}</ArrowLink>
            <ArrowLink href={localizePath('/audio', locale)}>{copy.openAudioStudioCta}</ArrowLink>
          </div>
        </React.Fragment>,
      ]}
    />
  );
}
