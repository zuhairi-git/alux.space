'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { ROW_LINK } from '@/components/ui/row-link';
import { getAudioLanguages } from '@/content/audio';
import { topicLabel } from '@/content/blog/topics';
import type { AudioItem } from '@/content/schema';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { formatClock } from '@/utils/formatClock';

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

/**
 * AudioRow — one episode in a list: play it from here, or open its page. The
 * row of the episode in the player is highlighted, shows the time played, and
 * draws it as a rule along its foot. Goes in a `ruled-list`.
 */
export default function AudioRow({ audio, as: Heading = 'h2' }: { audio: AudioItem; as?: 'h2' | 'h3' }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const { currentTrack, isPlaying, currentTime, duration, playTrack } = useGlobalAudio();

  // An article's narration plays under the article's id, so the file decides.
  const files = [audio.filePath, ...(audio.versions ?? []).map((version) => version.filePath)];
  const current = currentTrack !== null && files.includes(currentTrack.src);
  const playing = current && isPlaying;
  const languages = getAudioLanguages(audio).map((code) => code.toUpperCase());
  // Titles and descriptions are written in English only.
  const own = locale === 'en' ? {} : { lang: 'en', dir: 'ltr' as const };

  return (
    <div
      data-marked={current || undefined}
      className="mark-fill data-marked:[--focus-ring:var(--mark-ink)] group relative px-page grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-x-3 py-3 md:grid-cols-[3.5rem_minmax(0,1fr)_9rem_10rem] md:gap-x-6 md:py-0 lg:grid-cols-[3.5rem_minmax(0,42fr)_minmax(0,13fr)_minmax(0,28fr)_minmax(0,17fr)]"
    >
      <Button
        variant="icon"
        size="lg"
        onClick={() => playTrack(current ? { ...currentTrack } : audioTrack(audio))}
        aria-label={`${playing ? t('audioPage.pause') : t('audioPage.play')}: ${audio.title}`}
        className="relative z-20 -ms-2.5 max-md:self-start"
      >
        <Icon name={playing ? 'pause' : 'play_arrow'} size="lg" variant="filled" />
      </Button>

      <Heading className="type-h2 md:py-4">
        <Link
          href={localizePath(`/audio/${audio.slug}`, locale)}
          className={ROW_LINK}
        >
          <bdi {...own} className="mark-sweep">
            {audio.title}
          </bdi>
        </Link>
      </Heading>

      <div className="relative self-stretch bg-fill max-md:hidden">
        <Image src={audio.coverImage || '/images/main.jpg'} alt="" fill sizes="13vw" className="object-cover" />
      </div>

      <p {...own} className="type-body-sm max-lg:hidden">
        <span className="line-clamp-3">{audio.description}</span>
      </p>

      <div className="max-md:col-start-2 max-md:pt-1 type-body-sm">
        <span className="block type-h3 nums-tabular">
          <bdi dir="ltr">
            {current && duration > 0 ? `${formatClock(currentTime)} / ${formatClock(duration)}` : audio.duration}
          </bdi>
        </span>
        <span className="block">
          {topicLabel(audio.category, locale)}
          {languages.length > 1 && <span title={t('blogPage.languages', { languages: languages.join(', ') })}> · {languages.join(', ')}</span>}
        </span>
      </div>

      {current && duration > 0 && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 start-0 h-1 bg-mark-ink"
          style={{ inlineSize: `${(currentTime / duration) * 100}%` }}
        />
      )}
    </div>
  );
}
