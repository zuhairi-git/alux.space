'use client';

import React from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { getAudioLanguages } from '@/content/audio';
import { topicLabel } from '@/content/blog/topics';
import type { AudioItem } from '@/content/schema';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { useLanguage } from '@/context/LanguageContext';
import { Colon, splitTitle } from '@/components/blog/title';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { formatClock } from '@/utils/formatClock';
import './audio.css';

/** An episode as the site's one player takes it. */
export function audioTrack(audio: AudioItem) {
  return {
    id: audio.id,
    title: audio.title,
    subtitle: `${audio.category} · ${audio.author}`,
    src: audio.filePath,
    slug: audio.slug,
    durationLabel: audio.duration,
  };
}

/** Whether a file is a recording of this episode. An article's narration plays under the article's id, so the file decides. */
export const isIn = (audio: AudioItem, src: string) =>
  audio.filePath === src || (audio.versions ?? []).some((version) => version.filePath === src);

/** The title of an episode: its name, and what it adds after a colon in a smaller voice. Titles are written in English only. */
export function AudioTitle({ title }: { title: string }) {
  const { locale } = useLanguage();
  const { name, claim } = splitTitle(title);
  const own = locale === 'en' ? {} : { lang: 'en', dir: 'ltr' as const };
  return (
    <>
      <bdi {...own}>{name}</bdi>
      {claim && (
        <>
          <Colon />
          <span className="audio-claim">
            <bdi {...own}>{claim}</bdi>
          </span>
        </>
      )}
    </>
  );
}

/** The quiet line under the title of an episode: its topic, its languages and how long it is. */
export function AudioFacts({ audio, time }: { audio: AudioItem; time: string }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const languages = getAudioLanguages(audio).map((code) => code.toUpperCase()).join(', ');
  return (
    <p className="audio-facts nums-tabular">
      <span>{topicLabel(audio.category, locale)}</span>
      <span title={t('blogPage.languages', { languages })}>{languages}</span>
      <bdi dir="ltr">{time}</bdi>
    </p>
  );
}

/**
 * One episode in a list: play it from here, or open its page. The episode in the player has
 * the accent, and shows how much of it has been heard.
 */
export default function AudioRow({ audio, as: Heading = 'h2' }: { audio: AudioItem; as?: 'h2' | 'h3' }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { currentTrack, isPlaying, currentTime, duration, playTrack } = useGlobalAudio();

  const current = currentTrack !== null && isIn(audio, currentTrack.src);
  const playing = current && isPlaying;
  const timed = current && duration > 0;

  return (
    <div className="audio-row" data-current={current || undefined}>
      <Button
        variant="icon"
        size="lg"
        onClick={() => playTrack(current ? { ...currentTrack } : audioTrack(audio))}
        aria-label={`${playing ? t('audioPage.pause') : t('audioPage.play')}: ${audio.title}`}
      >
        <Icon name={playing ? 'pause' : 'play_arrow'} size="lg" variant="filled" />
      </Button>
      <Heading className="type-h2">
        <Link href={localizePath(`/audio/${audio.slug}`, locale)}>
          <AudioTitle title={audio.title} />
        </Link>
      </Heading>
      <AudioFacts audio={audio} time={timed ? `${formatClock(currentTime)} / ${formatClock(duration)}` : (audio.duration ?? '')} />
      {timed && (
        <span className="audio-heard" aria-hidden="true">
          <span style={{ transform: `scaleX(${(currentTime / duration).toFixed(4)})` }} />
        </span>
      )}
    </div>
  );
}
