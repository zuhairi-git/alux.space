'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { useGlobalAudio, type GlobalAudioTrack } from '@/context/AudioPlayerContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { formatClock } from '@/utils/formatClock';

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
    <div dir="ltr" className="space-y-5">
      <div>
        <input
          type="range"
          min={0}
          max={total > 0 ? Math.floor(total) : 1}
          step={1}
          value={Math.floor(time)}
          disabled={!loaded || total === 0}
          onChange={(event) => seekTo(Number(event.target.value))}
          aria-label={t('audioDock.position')}
          aria-valuetext={`${formatClock(time)} / ${total > 0 ? formatClock(total) : (track.durationLabel ?? '')}`}
          className="ds-slider"
          style={{ '--slider-share': `${total > 0 ? (time / total) * 100 : 0}%` } as React.CSSProperties}
        />
        <div className="flex items-center justify-between type-ui-body nums-tabular text-[var(--muted-foreground)]">
          <span>{formatClock(time)}</span>
          <span>{total > 0 ? formatClock(total) : (track.durationLabel ?? '--:--')}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          size="lg"
          onClick={() => playTrack(track)}
          leftIcon={<Icon name={playing ? 'pause' : 'play_arrow'} size="sm" variant="filled" />}
        >
          {playing ? t('audioDock.pause') : t('audioDock.play')}
        </Button>
        <Button variant="secondary" size="lg" onClick={() => skipBy(-15)} disabled={!loaded} aria-label={t('audioDock.Rewind')}>
          −15
        </Button>
        <Button variant="secondary" size="lg" onClick={() => skipBy(15)} disabled={!loaded} aria-label={t('audioDock.forward')}>
          +15
        </Button>
        <Button variant="secondary" size="lg" onClick={cyclePlaybackRate} aria-label={t('audioDock.speed', { rate: playbackRate })}>
          {playbackRate}×
        </Button>
      </div>
    </div>
  );
}
