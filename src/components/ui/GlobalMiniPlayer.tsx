'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import { getButtonClassName } from '@/components/ui/button-classes';
import Icon from '@/components/ui/Icon';
import { formatClock } from '@/utils/formatClock';
import './mini-player.css';

const ICON_BUTTON = getButtonClassName({ variant: 'icon', size: 'sm', className: 'min-h-11 min-w-11' });
const WORD_BUTTON =
  'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center px-1 type-ui-body nums-tabular';

/**
 * The audio that is playing, in a slim pane of glass at the foot of every page: what it is,
 * how far it is (the line along its top edge) and the controls.
 */
export default function GlobalMiniPlayer() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    togglePlay,
    seekTo,
    skipBy,
    cyclePlaybackRate,
    dismissTrack,
  } = useGlobalAudio();

  // Hide inside full-bleed mobile device studio routes
  if (!currentTrack || pathname?.startsWith('/mobile')) return null;

  const share = duration > 0 ? Math.min(1, currentTime / duration) : 0;
  const total = duration > 0 ? formatClock(duration) : (currentTrack.durationLabel ?? '--:--');

  return (
    <aside aria-label={t('audioDock.nowPlaying')} className="mini-player">
      {/* Time runs left to right in every language. */}
      <div
        role="slider"
        tabIndex={0}
        aria-label={t('audioDock.position')}
        aria-valuemin={0}
        aria-valuemax={Math.round(duration || 100)}
        aria-valuenow={Math.round(currentTime)}
        aria-valuetext={`${formatClock(currentTime)} / ${total}`}
        onClick={(e) => {
          if (!duration) return;
          const rect = e.currentTarget.getBoundingClientRect();
          seekTo(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * duration);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') skipBy(5);
          if (e.key === 'ArrowLeft') skipBy(-5);
        }}
        className="mini-player__time"
        dir="ltr"
      >
        <span>
          <span style={{ transform: `scaleX(${share.toFixed(4)})` }} />
        </span>
      </div>

      <div className="mini-player__row">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? t('audioDock.pause') : t('audioDock.play')}
          className={getButtonClassName({ variant: 'icon', size: 'lg' })}
        >
          <Icon name={isPlaying ? 'pause' : 'play_arrow'} size="md" variant="filled" />
        </button>
        <div className="mini-player__name">
          <p className="truncate type-ui-label">{currentTrack.title}</p>
          <p className="type-ui-meta nums-tabular text-[var(--muted-foreground)]" dir="ltr">
            <span className="block rtl:text-end">
              {formatClock(currentTime)} / {total}
            </span>
          </p>
        </div>

        <div className="mini-player__ways" dir="ltr">
          <button type="button" onClick={() => skipBy(-15)} aria-label={t('audioDock.Rewind')} className={`${WORD_BUTTON} max-sm:hidden`}>
            −15
          </button>
          <button type="button" onClick={() => skipBy(15)} aria-label={t('audioDock.forward')} className={`${WORD_BUTTON} max-sm:hidden`}>
            +15
          </button>
          <button
            type="button"
            onClick={cyclePlaybackRate}
            aria-label={t('audioDock.speed', { rate: playbackRate })}
            className={WORD_BUTTON}
          >
            {playbackRate}×
          </button>
          {currentTrack.slug && (
            <Link
              href={localizePath(`/audio/${currentTrack.slug}`, locale)}
              aria-label={t('audioDock.openStudio')}
              className={`${ICON_BUTTON} max-sm:hidden`}
            >
              <Icon name="open_in_new" size="sm" />
            </Link>
          )}
          <button type="button" onClick={dismissTrack} aria-label={t('audioDock.dismiss')} className={ICON_BUTTON}>
            <Icon name="close" size="sm" />
          </button>
        </div>
      </div>
    </aside>
  );
}
