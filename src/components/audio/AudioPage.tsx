'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { AudioMetadata } from '@/types/audio';
import { getAudioLanguages, getAudioVersion, getRelatedAudio } from '@/data/audioLibrary';
import AudioPlayer from '@/components/ui/AudioPlayer';
import { localizePath } from '@/i18n';

interface AudioPageProps {
  audio: AudioMetadata;
  onPlayAudio?: (audio: AudioMetadata) => void;
}

export default function AudioPage({ audio: originalAudio }: AudioPageProps) {
  const { locale } = useLanguage();
  const { currentTrack, isPlaying, playTrack } = useGlobalAudio();
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'fi' | 'ar'>(originalAudio.language);

  const audio = getAudioVersion(originalAudio, selectedLanguage);
  const availableLanguages = getAudioLanguages(originalAudio);
  const relatedAudio = getRelatedAudio(audio, 3);

  const isDockedPlaying = currentTrack?.src === audio.filePath && isPlaying;

  const backText =
    locale === 'fi'
      ? 'Takaisin äänistudioon'
      : locale === 'ar'
      ? 'العودة إلى المكتبة الصوتية'
      : 'Back to Audio Studio';

  const dockText =
    locale === 'fi'
      ? 'Toista kelluvassa minisoittimessa'
      : locale === 'ar'
      ? 'تشغيل في المشغل العائم المستمر'
      : 'Play in Persistent Mini-Player';

  const pauseText =
    locale === 'fi' ? 'Keskeytä minisoitin' : locale === 'ar' ? 'إيقاف مؤقت' : 'Pause Mini-Player';

  const relatedTitle =
    locale === 'fi' ? 'Seuraavaksi kuunteluun' : locale === 'ar' ? 'حلقات ذات صلة' : 'More from Audio Studio';

  return (
    <div className="min-h-screen bg-background text-foreground pt-28 md:pt-36 pb-24">
      <div className="container mx-auto px-4 max-w-5xl space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Audio navigation">
          <Link
            href={localizePath('/audio', locale)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
          >
            <Icon name="arrow_back" size="xs" className="rtl-mirror" />
            <span>{backText}</span>
          </Link>
        </nav>

        {/* Studio Episode Card */}
        <section className="surface-panel rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8 border-[var(--border-strong)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 relative aspect-square max-w-[260px] w-full mx-auto rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-2)] shadow-lg">
              <Image
                src={audio.coverImage || '/images/main.jpg'}
                alt={audio.title}
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="editorial-kicker text-[10px] px-2.5 py-1 rounded-md bg-[var(--primary)]/12">
                  {audio.category}
                </span>
                <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
                  {audio.duration} · {audio.format ?? 'MP3'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {audio.title}
              </h1>
              <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
                {audio.description}
              </p>

              {/* Multi-language audio switcher if episode has EN + FI recordings */}
              {availableLanguages.length > 1 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-[var(--muted-foreground)]">
                    Audio track:
                  </span>
                  {availableLanguages.map((lang) => (
                    <Button
                      key={lang}
                      variant={selectedLanguage === lang ? 'primary' : 'tertiary'}
                      size="sm"
                      onClick={() => setSelectedLanguage(lang as 'en' | 'fi' | 'ar')}
                      className="rounded-xl font-mono-tabular uppercase"
                    >
                      {lang}
                    </Button>
                  ))}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button
                  variant={isDockedPlaying ? 'primary' : 'secondary'}
                  size="md"
                  onClick={() =>
                    playTrack({
                      id: audio.id,
                      title: audio.title,
                      subtitle: `${audio.category} · ${audio.author}`,
                      src: audio.filePath,
                      slug: audio.slug,
                      durationLabel: audio.duration,
                    })
                  }
                  leftIcon={<Icon name={isDockedPlaying ? 'stop' : 'play_arrow'} size="sm" />}
                  className="rounded-xl"
                >
                  {isDockedPlaying ? pauseText : dockText}
                </Button>

                <a
                  href={audio.filePath}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl surface-elevated text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                >
                  <Icon name="download" size="xs" />
                  <span>Download ({audio.format ?? 'Audio'})</span>
                </a>
              </div>
            </div>
          </div>

          {/* Dedicated Studio Scrubber */}
          <div data-audio-player className="pt-6 border-t border-[var(--border-subtle)]">
            <AudioPlayer src={audio.filePath} title={audio.title} />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {audio.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-lg surface-elevated text-[var(--muted-foreground)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </section>

        {/* Related Episodes */}
        {relatedAudio.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight">{relatedTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedAudio.map((rel) => (
                <Link
                  key={rel.id}
                  href={localizePath(`/audio/${rel.slug}`, locale)}
                  className="surface-panel rounded-2xl p-4 hover:border-[var(--primary)]/50 transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <div className="editorial-kicker text-[10px] mb-1">
                      {rel.category} · {rel.duration}
                    </div>
                    <div className="font-bold text-sm group-hover:text-[var(--primary)] transition-colors">
                      {rel.title}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)]">
                    <span>Listen</span>
                    <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
