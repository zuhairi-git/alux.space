'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { useAnalyticsTracking } from '../../../seo/AnalyticsProvider';

type Track = Parameters<ReturnType<typeof useGlobalAudio>['playTrack']>[0];

/**
 * Plays the featured narration in the site's one player. The track keeps the
 * article's id, so Home, the blog index and the article show the same state.
 */
export default function FeaturedAudioButton({
  track,
  playLabel,
  pauseLabel,
}: {
  track: Track;
  playLabel: string;
  pauseLabel: string;
}) {
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();
  const { trackEvent } = useAnalyticsTracking();
  const playing = currentTrack?.id === track.id && isPlaying;

  return (
    <Button
      variant="glass"
      onClick={() => {
        playTrack(track);
        trackEvent('home_audio_toggle', 'audio', track.slug);
      }}
      leftIcon={<Icon name={playing ? 'stop' : 'play_arrow'} size="sm" />}
      className="rounded-xl bg-white/20 hover:bg-white/30 border-white/30 text-white font-semibold"
    >
      {playing ? pauseLabel : playLabel}
    </Button>
  );
}
