'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { LibraryTools } from '@/components/ui/LibraryTop';
import { audioLibrary, getAudioCategories, getAudioVersion } from '@/content/audio';
import { topicLabel } from '@/content/blog/topics';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import AudioRow, { AudioFacts, AudioTitle, isIn } from './AudioRow';
import ListeningWall from './ListeningWall';

const ALL = 'all';

/** The listening room: the episode in the player, or else the newest, and all of them below. */
export default function AudioLibrary() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { currentTrack } = useGlobalAudio();
  const [category, setCategory] = useState<string>(ALL);
  const [searchQuery, setSearchQuery] = useState('');

  const episodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return audioLibrary.filter((item) => {
      if (category !== ALL && item.category !== category) return false;
      return [item.title, item.description, topicLabel(item.category, locale), ...item.tags].some((text) =>
        text.toLowerCase().includes(q)
      );
    });
  }, [category, locale, searchQuery]);

  const recorded = audioLibrary.find((item) => currentTrack && isIn(item, currentTrack.src)) ?? audioLibrary[0];
  const version = recorded.versions?.find(({ filePath }) => filePath === currentTrack?.src);
  const chosen = version ? getAudioVersion(recorded, version.language) : recorded;
  // Descriptions are written in English only.
  const own = locale === 'en' ? {} : { lang: 'en', dir: 'ltr' as const };

  return (
    <>
      <ListeningWall audio={chosen}>
        <header>
          <h1 className="type-h2">{t('audioPage.title')}</h1>
          <p className="type-body">{t('audioPage.subtitle')}</p>
        </header>
        <div>
          <h2 className="audio-title type-display">
            <Link href={localizePath(`/audio/${chosen.slug}`, locale)}>
              <AudioTitle title={chosen.title} />
            </Link>
          </h2>
          <AudioFacts audio={recorded} time={chosen.duration ?? ''} />
          <p {...own} className="type-body-sm">
            {chosen.description}
          </p>
        </div>
      </ListeningWall>

      <LibraryTools
        filter={{
          label: t('blogPage.topics'),
          value: category,
          onChange: setCategory,
          options: [
            { value: ALL, label: `${t('audioPage.all')} ${audioLibrary.length}` },
            ...getAudioCategories().map((name) => ({
              value: name,
              label: `${topicLabel(name, locale)} ${audioLibrary.filter((item) => item.category === name).length}`,
            })),
          ],
        }}
        search={{ placeholder: t('audioPage.search'), value: searchQuery, onChange: setSearchQuery }}
      />

      {episodes.length > 0 ? (
        <ul className="audio-list read-sun">
          {episodes.map((audio) => (
            <li key={audio.id}>
              <AudioRow audio={audio} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="audio-list type-lead">{t('audioPage.empty')}</p>
      )}
    </>
  );
}
