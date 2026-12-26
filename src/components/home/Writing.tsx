import React from 'react';
import Link from 'next/link';
import ArticleRow from '@/components/blog/ArticleRow';
import NarrationButton from '@/components/blog/NarrationButton';
import { getAudioBySlug } from '@/content/audio';
import { leadPost, postCopy, posts } from '@/content/blog';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { localizePath } from '@/i18n';
import { getTranslation } from '@/utils/translations';

/**
 * The articles, in the rows of the blog. The one that leads the blog leads
 * here too, with its narration.
 */
export default function Writing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const lead = leadPost(posts);
  if (!lead) return null;
  const narration = lead.audio ? getAudioBySlug(lead.audio) : null;

  return (
    <section id="podcast" className="pt-section">
      <h2 className="max-w-[24em] px-page pb-8 type-h2 font-normal">{copy.editorialTitle}</h2>
      <ul className="ruled-list rule-b">
        <li>
          <ArticleRow post={lead} as="h3" />
          {narration && (
            <div className="px-page pt-1 pb-4">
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
            </div>
          )}
        </li>
        {posts
          .filter((post) => post !== lead)
          .map((post) => (
            <li key={post.slug}>
              <ArticleRow post={post} as="h3" />
            </li>
          ))}
      </ul>
      <p className="flex flex-wrap justify-between gap-x-12 gap-y-3 px-page pt-6 type-lead">
        <Link href={localizePath('/blog', locale)} className="link">
          {copy.allArticlesCta}
        </Link>
        <Link href={localizePath('/audio', locale)} className="link">
          {copy.openAudioStudioCta}
        </Link>
      </p>
    </section>
  );
}
