'use client';

import React, { useState } from 'react';
import ArrowLink from '@/components/ui/ArrowLink';
import Icon from '@/components/ui/Icon';
import Segmented from '@/components/ui/Segmented';
import { getAudioLanguages, getAudioVersion, getRelatedAudio } from '@/content/audio';
import { topicLabel } from '@/content/blog/topics';
import type { AudioItem } from '@/content/schema';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import AudioRow, { AudioTitle } from './AudioRow';
import ListeningWall from './ListeningWall';

/** One episode: its title, the player, what it is about, and what else there is to hear. */
export default function AudioPage({ audio: recorded }: { audio: AudioItem }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [language, setLanguage] = useState<AudioItem['language']>(recorded.language);

  const audio = getAudioVersion(recorded, language);
  const languages = getAudioLanguages(recorded) as AudioItem['language'][];
  const related = getRelatedAudio(audio, 3);
  const format = audio.format ?? 'M4A';
  // Descriptions are written in English only.
  const own = locale === 'en' ? {} : { lang: 'en', dir: 'ltr' as const };

  return (
    <>
      <article>
        <ListeningWall audio={audio} mirrored>
          <nav aria-label={t('audioPage.back')}>
            <ArrowLink back href={localizePath('/audio', locale)} className="type-body-sm">
              {t('audioPage.back')}
            </ArrowLink>
          </nav>
          <div>
            <h1 className="audio-title type-display">
              <AudioTitle title={audio.title} />
            </h1>
            <p className="audio-facts nums-tabular">
              <span>{topicLabel(audio.category, locale)}</span>
              <bdi dir="ltr">{audio.duration}</bdi>
              <span>{format}</span>
            </p>
          </div>
        </ListeningWall>

        <div className="audio-about">
          <p role="doc-subtitle" {...own} className="type-h3">
            {audio.description}
          </p>
          <div>
            {languages.length > 1 && (
              <div className="audio-language">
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
            <a href={audio.filePath} download className="link inline-flex min-h-11 items-center gap-2 type-body">
              <Icon name="download" size="md" />
              {t('audioPage.download', { format })}
            </a>
            <ul aria-label={t('blogPage.topics')} className="audio-facts">
              {audio.tags.map((tag) => (
                <li key={tag}>{topicLabel(tag, locale)}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-audio" className="audio-list read-sun">
          <h2 id="related-audio" className="type-h3">
            {t('audioPage.related')}
          </h2>
          <ul>
            {related.map((item) => (
              <li key={item.id}>
                <AudioRow audio={item} as="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
