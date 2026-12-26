'use client';

import React, { useState } from 'react';
import ReadingHeader from '@/components/blog/ReadingHeader';
import Icon from '@/components/ui/Icon';
import Segmented from '@/components/ui/Segmented';
import StudioPlayer from '@/components/ui/StudioPlayer';
import { getAudioLanguages, getAudioVersion, getRelatedAudio } from '@/content/audio';
import { topicLabel } from '@/content/blog/topics';
import type { AudioItem } from '@/content/schema';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import AudioRow, { audioTrack } from './AudioRow';

/** One episode: its title, the player, what it is about, and what else there is to hear. */
export default function AudioPage({ audio: recorded }: { audio: AudioItem }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [language, setLanguage] = useState<AudioItem['language']>(recorded.language);

  const audio = getAudioVersion(recorded, language);
  const languages = getAudioLanguages(recorded) as AudioItem['language'][];
  const related = getRelatedAudio(audio, 3);
  const format = audio.format ?? 'M4A';

  return (
    <div className="min-h-screen bg-background text-foreground pt-2 pb-[var(--section-gap)]">
      <article>
        <ReadingHeader
          back={{ href: localizePath('/audio', locale), label: t('audioPage.back'), navLabel: t('audioPage.back') }}
          title={audio.title}
          lang={locale === 'en' ? undefined : 'en'}
          facts={[topicLabel(audio.category, locale), audio.duration, format]}
          action={
            <a href={audio.filePath} download className="link inline-flex min-h-11 items-center gap-2">
              <Icon name="download" size="md" />
              {t('audioPage.download', { format })}
            </a>
          }
          tool={<StudioPlayer track={audioTrack(audio)} />}
          description={audio.description}
          image={{ src: audio.coverImage || '/images/main.jpg', alt: '' }}
        >
          <div className="space-y-6">
            {languages.length > 1 && (
              <div className="flex flex-wrap items-center gap-x-6">
                <span aria-hidden="true" className="type-body-sm">
                  {t('audioPage.track')}
                </span>
                <Segmented
                  size="lg"
                  label={t('audioPage.track')}
                  value={language}
                  onChange={setLanguage}
                  options={languages.map((code) => ({ value: code, label: code.toUpperCase() }))}
                />
              </div>
            )}
            <ul aria-label={t('blogPage.topics')} className="flex flex-wrap gap-x-6 gap-y-1 type-body-sm">
              {audio.tags.map((tag) => (
                <li key={tag}>{topicLabel(tag, locale)}</li>
              ))}
            </ul>
          </div>
        </ReadingHeader>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-audio" className="pt-section">
          <h2 id="related-audio" className="px-page pb-5 type-h2">
            {t('audioPage.related')}
          </h2>
          <ul className="ruled-list rule-b">
            {related.map((item) => (
              <li key={item.id}>
                <AudioRow audio={item} as="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
