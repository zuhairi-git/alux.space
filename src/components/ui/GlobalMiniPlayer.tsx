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

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const ICON_BUTTON = getButtonClassName({ variant: 'icon', size: 'sm' });
const WORD_BUTTON =
  'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center px-1 type-ui-body nums-tabular';

/**
 * The audio that is playing, in a bar along the bottom of every page: what it
 * is, how far it is (the line along the top edge) and the controls.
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

  return (
    <aside
      aria-label={t('audioDock.nowPlaying')}
      className="mini-player fixed inset-x-0 bottom-0 z-40 bg-[var(--background)] pb-[env(safe-area-inset-bottom)] text-[var(--foreground)]"
    >
      {/* Time runs left to right in every language. */}
      <div
        role="slider"
        tabIndex={0}
        aria-label={t('audioDock.position')}
        aria-valuemin={0}
        aria-valuemax={Math.round(duration || 100)}
        aria-valuenow={Math.round(currentTime)}
        aria-valuetext={`${formatClock(currentTime)} / ${duration > 0 ? formatClock(duration) : (currentTrack.durationLabel ?? '--:--')}`}
        onClick={(e) => {
          if (!duration) return;
          const rect = e.currentTarget.getBoundingClientRect();
          seekTo(Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * duration);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') skipBy(5);
          if (e.key === 'ArrowLeft') skipBy(-5);
        }}
        className="group flex h-3 cursor-pointer items-start focus-visible:-outline-offset-3!"
        dir="ltr"
      >
        <div className="relative h-px w-full bg-[var(--border-strong)]">
          <div className="absolute top-0 h-0.5 bg-primary" style={{ width: `${share * 100}%` }} />
        </div>
      </div>

      <div className="flex h-[calc(var(--player-height)-1rem)] items-center gap-x-3 px-page">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? t('audioDock.pause') : t('audioDock.play')}
          className={getButtonClassName({ className: 'w-12 px-0!' })}
        >
          <Icon name={isPlaying ? 'pause' : 'play_arrow'} size="sm" variant="filled" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate type-ui-label">{currentTrack.title}</p>
          <p className="type-ui-meta nums-tabular text-[var(--muted-foreground)]" dir="ltr">
            <span className="block rtl:text-end">
              {formatClock(currentTime)} / {duration > 0 ? formatClock(duration) : (currentTrack.durationLabel ?? '--:--')}
            </span>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-x-2" dir="ltr">
          <button type="button" onClick={() => skipBy(-15)} aria-label={t('audioDock.Rewind')} className={`${WORD_BUTTON} max-sm:hidden`}>
            <span className="mark-sweep">−15</span>
          </button>
          <button type="button" onClick={() => skipBy(15)} aria-label={t('audioDock.forward')} className={`${WORD_BUTTON} max-sm:hidden`}>
            <span className="mark-sweep">+15</span>
          </button>
          <button
            type="button"
            onClick={cyclePlaybackRate}
            aria-label={t('audioDock.speed', { rate: playbackRate })}
            className={WORD_BUTTON}
          >
            <span className="mark-sweep">{playbackRate}×</span>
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
