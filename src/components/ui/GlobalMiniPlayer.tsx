'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { localizePath } from '@/i18n';
import Icon from '@/components/ui/Icon';

function formatClock(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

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
  if (pathname?.startsWith('/mobile')) return null;

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <AnimatePresence>
      {currentTrack && (
        <motion.aside
          key={currentTrack.id}
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          aria-label={t('audioDock.nowPlaying')}
          className="fixed bottom-20 md:bottom-5 inset-x-0 z-40 px-3 sm:px-6 pointer-events-none"
        >
          <div className="mx-auto max-w-3xl pointer-events-auto surface-floating rounded-2xl overflow-hidden shadow-2xl">
            {/* Interactive Progress Scrubber */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Audio progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration || 100)}
              aria-valuenow={Math.round(currentTime)}
              onClick={(e) => {
                if (!duration) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                seekTo(ratio * duration);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') skipBy(5);
                if (e.key === 'ArrowLeft') skipBy(-5);
              }}
              className="h-1.5 w-full bg-[var(--foreground)]/10 cursor-pointer group relative"
              dir="ltr"
            >
              <div
                className="h-full bg-gradient-to-r from-[var(--primary)] via-[var(--gradient-mid)] to-[var(--gradient-end)] transition-[width] duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="px-4 py-2.5 flex items-center justify-between gap-3">
              {/* Track Meta */}
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? t('audioDock.pause') : t('audioDock.play')}
                  className="h-10 w-10 rounded-xl bg-[var(--primary)] text-[var(--text-on-primary)] flex items-center justify-center shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <Icon name={isPlaying ? 'stop' : 'play_arrow'} size="sm" />
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="editorial-kicker text-[10px]">{t('audioDock.nowPlaying')}</span>
                    <span className="font-mono-tabular text-[11px] text-[var(--muted-foreground)]" dir="ltr">
                      {formatClock(currentTime)} / {duration > 0 ? formatClock(duration) : (currentTrack.durationLabel ?? '--:--')}
                    </span>
                  </div>
                  <p className="text-sm font-semibold truncate text-[var(--foreground)]">
                    {currentTrack.title}
                  </p>
                </div>
              </div>

              {/* Transport Controls */}
              <div className="flex items-center gap-1.5 shrink-0" dir="ltr">
                <button
                  type="button"
                  onClick={() => skipBy(-15)}
                  aria-label={t('audioDock.Rewind')}
                  className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5 transition-colors cursor-pointer"
                >
                  <Icon name="skip_previous" size="xs" />
                </button>
                <button
                  type="button"
                  onClick={() => skipBy(15)}
                  aria-label={t('audioDock.forward')}
                  className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5 transition-colors cursor-pointer"
                >
                  <Icon name="skip_next" size="xs" />
                </button>
                <button
                  type="button"
                  onClick={cyclePlaybackRate}
                  className="font-mono-tabular text-xs font-semibold px-2 py-1 rounded-lg border border-[var(--border-subtle)] text-[var(--foreground)]/80 hover:border-[var(--primary)]/50 hover:text-[var(--primary)] transition-colors cursor-pointer"
                >
                  {playbackRate}x
                </button>
                {currentTrack.slug && (
                  <Link
                    href={localizePath(`/audio/${currentTrack.slug}`, locale)}
                    aria-label={t('audioDock.openStudio')}
                    className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[var(--muted-foreground)] hover:text-[var(--primary)] hover:bg-[var(--foreground)]/5 transition-colors"
                  >
                    <Icon name="open_in_new" size="xs" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={dismissTrack}
                  aria-label={t('audioDock.dismiss')}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5 transition-colors cursor-pointer"
                >
                  <Icon name="close" size="xs" />
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
