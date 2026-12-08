/**
 * Audio collection.
 *
 * To add an item: create `<slug>.ts` beside this file and add it to the list
 * below. The audio file and cover image must exist under /public.
 */
import { i18n } from '../../i18n';
import type { AudioItem, AudioLibraryInfo, Locale } from '../schema';

import embracingAiEra from './embracing-ai-era';
import embracingAiAlternative from './embracing-ai-alternative';
import sharpenedByMachine from './sharpened-by-machine';
import podcastDailyRhythm from './podcast-daily-rhythm';
import podcastBlogInsights from './podcast-blog-insights';

export const audioLibraryConfig: AudioLibraryInfo = {
  title: 'Podcast & Audio Articles',
  description:
    'A collection of audio content including podcasts, blog narrations, and insights on design, technology, and innovation.',
  author: 'Ali Al-Zuhairi',
  website: 'https://alux.space',
  coverImage: '/images/main.jpg',
  copyright: '© 2025 Ali Al-Zuhairi',
};

export const audioLibrary: AudioItem[] = [
  embracingAiEra,
  embracingAiAlternative,
  sharpenedByMachine,
  podcastDailyRhythm,
  podcastBlogInsights,
];

/** Audio detail UIs ship in every site locale. Recording availability is tracked per item. */
export const audioPageLocales = i18n.locales;

export function getAudioBySlug(slug: string): AudioItem | null {
  return audioLibrary.find((audio) => audio.slug === slug) ?? null;
}

/** The item in the requested language, or as recorded when that version does not exist. */
export function getAudioVersion(audio: AudioItem, language: Locale): AudioItem {
  const version = audio.isMultiLanguage
    ? audio.versions?.find((candidate) => candidate.language === language)
    : undefined;
  if (!version) return audio;

  return {
    ...audio,
    language: version.language,
    fileName: version.fileName,
    filePath: version.filePath,
    duration: version.duration || audio.duration,
    seoTitle: version.seoTitle || audio.seoTitle,
    seoDescription: version.seoDescription || audio.seoDescription,
  };
}

export function getAudioBySlugAndLanguage(slug: string, language: Locale): AudioItem | null {
  const audio = getAudioBySlug(slug);
  return audio ? getAudioVersion(audio, language) : null;
}

/** Languages an item is recorded in. */
export function getAudioLanguages(audio: AudioItem): string[] {
  if (audio.isMultiLanguage && audio.versions) {
    return audio.versions.map((version) => version.language);
  }
  return [audio.language];
}

export function getAudioCategories(): string[] {
  return [...new Set(audioLibrary.map((audio) => audio.category))];
}

export function getRelatedAudio(current: AudioItem, limit = 3): AudioItem[] {
  return audioLibrary
    .filter((audio) => audio.id !== current.id)
    .filter(
      (audio) =>
        audio.category === current.category || audio.tags.some((tag) => current.tags.includes(tag))
    )
    .slice(0, limit);
}
