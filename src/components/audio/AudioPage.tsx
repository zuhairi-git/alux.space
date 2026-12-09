'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button, Icon } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { AudioMetadata } from '@/types/audio';
import { getAudioLanguages, getAudioVersion, getRelatedAudio } from '@/content/audio';
import StudioPlayer from '@/components/ui/StudioPlayer';
import { localizePath } from '@/i18n';

interface AudioPageProps {
  audio: AudioMetadata;
}

export default function AudioPage({ audio: originalAudio }: AudioPageProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'fi' | 'ar'>(originalAudio.language);

  const audio = getAudioVersion(originalAudio, selectedLanguage);
  const availableLanguages = getAudioLanguages(originalAudio);
  const relatedAudio = getRelatedAudio(audio, 3);

  return (
    <div className="min-h-screen bg-background text-foreground pt-10 md:pt-36 pb-24">
      <div className="container mx-auto px-4 max-w-5xl space-y-10">
        {/* Breadcrumb */}
        <nav aria-label={t('audioPage.back')}>
          <Link
            href={localizePath('/audio', locale)}
            className="inline-flex items-center gap-2 max-md:min-h-11 type-ui-label text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
          >
            <Icon name="arrow_back" size="xs" className="rtl-mirror" />
            <span>{t('audioPage.back')}</span>
          </Link>
        </nav>

        {/* Studio Episode Card */}
        <section className="surface-panel rounded-3xl max-sm:rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8 border-[var(--border-strong)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 relative aspect-square max-w-64 w-full mx-auto rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--surface-2)]">
              <Image
                src={audio.coverImage || '/images/main.jpg'}
                alt=""
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>

            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="editorial-kicker">{audio.category}</span>
                <span className="type-ui-data text-[var(--muted-foreground)]">
                  {audio.duration} · {audio.format ?? 'M4A'}
                </span>
              </div>

              <h1 className="type-h1">{audio.title}</h1>
              <p className="type-body measure-reading text-[var(--muted-foreground)]">
                {audio.description}
              </p>

              {/* Language switcher, when the episode is recorded in more than one */}
              {availableLanguages.length > 1 && (
                <div
                  role="group"
                  aria-label={t('audioPage.track')}
                  className="flex flex-wrap items-center gap-2 pt-1"
                >
                  <span className="type-ui-label text-[var(--muted-foreground)]">
                    {t('audioPage.track')}
                  </span>
                  {availableLanguages.map((lang) => (
                    <Button
                      key={lang}
                      variant={selectedLanguage === lang ? 'primary' : 'tertiary'}
                      size="sm"
                      aria-pressed={selectedLanguage === lang}
                      onClick={() => setSelectedLanguage(lang as 'en' | 'fi' | 'ar')}
                      className="rounded-xl"
                    >
                      {lang.toUpperCase()}
                    </Button>
                  ))}
                </div>
              )}

              <a
                href={audio.filePath}
                download
                className="ds-btn ds-btn--secondary inline-flex items-center gap-2 min-h-11 px-4 rounded-xl surface-elevated type-ui-label text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
              >
                <Icon name="download" size="xs" />
                <span>{t('audioPage.download', { format: audio.format ?? 'M4A' })}</span>
              </a>
            </div>
          </div>

          {/* The player: a view of the same engine the mini-player uses */}
          <div className="pt-6 border-t border-[var(--border-subtle)]">
            <StudioPlayer
              track={{
                id: audio.id,
                title: audio.title,
                subtitle: `${audio.category} · ${audio.author}`,
                src: audio.filePath,
                slug: audio.slug,
                durationLabel: audio.duration,
              }}
            />
          </div>

          {/* Tags */}
          <ul className="flex flex-wrap gap-1.5">
            {audio.tags.map((tag) => (
              <li
                key={tag}
                className="type-micro px-2.5 py-1 rounded-lg surface-elevated text-[var(--muted-foreground)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>

        {/* Related Episodes */}
        {relatedAudio.length > 0 && (
          <section className="space-y-4">
            <h2 className="type-h3">{t('audioPage.related')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedAudio.map((rel) => (
                <Link
                  key={rel.id}
                  href={localizePath(`/audio/${rel.slug}`, locale)}
                  className="surface-panel rounded-2xl p-4 hover:border-[var(--primary)]/50 transition-colors flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <div className="type-micro nums-tabular text-[var(--muted-foreground)] mb-1">
                      {rel.category} · {rel.duration}
                    </div>
                    <div className="type-h4 group-hover:text-[var(--primary)] transition-colors">
                      {rel.title}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 type-ui-label text-[var(--primary)]">
                    <span>{t('audioPage.listen')}</span>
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
