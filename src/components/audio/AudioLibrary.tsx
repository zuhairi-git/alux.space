'use client';

import React, { useMemo, useState } from 'react';
import LibraryTop from '@/components/ui/LibraryTop';
import { audioLibrary, getAudioCategories } from '@/content/audio';
import { topicLabel } from '@/content/blog/topics';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import AudioRow from './AudioRow';

const ALL = 'all';

export default function AudioLibrary() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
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

  return (
    <div className="min-h-screen bg-background text-foreground pb-[var(--section-gap)]">
      <LibraryTop
        title={t('audioPage.title')}
        lead={t('audioPage.subtitle')}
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
        <ul className="ruled-list rule-b">
          {episodes.map((audio) => (
            <li key={audio.id}>
              <AudioRow audio={audio} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rule-t-strong rule-b px-page py-7 type-lead">{t('audioPage.empty')}</p>
      )}
    </div>
  );
}
