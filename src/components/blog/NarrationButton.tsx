'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import Mark from '@/components/ui/Mark';
import { useGlobalAudio, type GlobalAudioTrack } from '@/context/AudioPlayerContext';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';

/**
 * Plays the recording of an article in the site's one player. The track carries
 * the article's slug as its id, so the index, the article and Home show the
 * same state.
 */
export default function NarrationButton({
  track,
  playLabel,
  pauseLabel,
  event,
}: {
  track: GlobalAudioTrack;
  playLabel: string;
  pauseLabel: string;
  /** Analytics event sent on click: action, category and an optional label. */
  event?: [action: string, category: string, label?: string];
}) {
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();
  const { trackEvent } = useAnalyticsTracking();
  const playing = currentTrack?.id === track.id && isPlaying;

  return (
    <Button
      variant="tertiary"
      size="lg"
      onClick={() => {
        playTrack(track);
        if (event) trackEvent(...event);
      }}
      leftIcon={<Icon name={playing ? 'pause' : 'play_arrow'} size="sm" variant="filled" />}
    >
      {playing ? <Mark>{pauseLabel}</Mark> : playLabel}
      <span className="font-normal whitespace-nowrap nums-tabular">{track.durationLabel}</span>
    </Button>
  );
}
