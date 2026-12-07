'use client';

import React from 'react';
import Icon from '@/components/ui/Icon';
import { useGlobalAudio, type GlobalAudioTrack } from '@/context/AudioPlayerContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';

function clock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const SECONDARY =
  'inline-flex items-center justify-center size-11 rounded-full surface-elevated text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:border-[var(--primary)]/50 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';

/**
 * StudioPlayer — the full-size player on an audio page.
 *
 * It is a view of the site's single audio engine (AudioPlayerContext), the
 * same one the mini-player shows. Starting playback here and leaving the page
 * keeps the audio going in the mini-player; there is no second <audio>.
 */
export default function StudioPlayer({ track }: { track: GlobalAudioTrack }) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    playTrack,
    seekTo,
    skipBy,
    cyclePlaybackRate,
  } = useGlobalAudio();

  // Until this track is the one in the engine, the controls show it at rest.
  const loaded = currentTrack?.src === track.src;
  const playing = loaded && isPlaying;
  const time = loaded ? currentTime : 0;
  const total = loaded ? duration : 0;

  return (
    // Transport runs left to right in every language, like the media itself.
    <div dir="ltr" className="space-y-4">
      <div className="space-y-1">
        <input
          type="range"
          min={0}
          max={total > 0 ? Math.floor(total) : 1}
          step={1}
          value={Math.floor(time)}
          disabled={!loaded || total === 0}
          onChange={(event) => seekTo(Number(event.target.value))}
          aria-label={t('audioDock.position')}
          aria-valuetext={`${clock(time)} / ${total > 0 ? clock(total) : (track.durationLabel ?? '')}`}
          className="block w-full h-11 accent-[var(--primary)] cursor-pointer disabled:cursor-not-allowed"
        />
        <div className="flex items-center justify-between type-ui-data text-[var(--muted-foreground)]">
          <span>{clock(time)}</span>
          <span>{total > 0 ? clock(total) : (track.durationLabel ?? '--:--')}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => skipBy(-15)}
          disabled={!loaded}
          aria-label={t('audioDock.Rewind')}
          className={SECONDARY}
        >
          <Icon name="skip_previous" size="sm" />
        </button>

        <button
          type="button"
          onClick={() => playTrack(track)}
          aria-label={playing ? t('audioDock.pause') : t('audioDock.play')}
          className="inline-flex items-center justify-center size-14 rounded-full bg-[var(--primary)] text-[var(--text-on-primary)] hover:opacity-90 transition-opacity cursor-pointer"
        >
          <Icon name={playing ? 'pause' : 'play_arrow'} size="lg" />
        </button>

        <button
          type="button"
          onClick={() => skipBy(15)}
          disabled={!loaded}
          aria-label={t('audioDock.forward')}
          className={SECONDARY}
        >
          <Icon name="skip_next" size="sm" />
        </button>

        <button
          type="button"
          onClick={cyclePlaybackRate}
          aria-label={t('audioDock.speed', { rate: playbackRate })}
          className={`${SECONDARY} w-auto px-4 type-ui-data text-[var(--foreground)]`}
        >
          {playbackRate}×
        </button>
      </div>
    </div>
  );
}
