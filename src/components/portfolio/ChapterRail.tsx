'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import Icon from '@/components/ui/Icon';

interface Chapter {
  id: string;
  number: string;
  title: string;
}

/**
 * ChapterRail — where the reader is in a case study.
 *
 * It finds the chapters itself: every <CaseStudySection> marks its element
 * with `data-chapter`, so a study gets the rail by rendering sections and
 * placing <ChapterRail /> once.
 *
 *   - a thin progress line at the top of the page, at every width
 *   - from 1440px, a rail in the left margin with every chapter
 *   - below that, a bar that shows the current chapter and opens the rest
 *
 * The active chapter is marked in the project accent.
 */
export default function ChapterRail() {
  const { locale, isRtl } = useLanguage();
  const { t } = useTranslations(locale);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const collect = () => {
      const found = Array.from(document.querySelectorAll<HTMLElement>('section[data-chapter]')).map(
        (el) => ({
          id: el.id,
          number: el.dataset.chapter ?? '',
          title: el.dataset.chapterTitle ?? '',
        })
      );
      setChapters((current) =>
        current.length === found.length && current.every((c, i) => c.id === found[i].id && c.title === found[i].title)
          ? current
          : found
      );
      return found;
    };

    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0);

      const found = collect();
      let current = '';
      for (const chapter of found) {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= 200) current = chapter.id;
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // Chapter titles are translated, so they are collected again per language.
  }, [locale]);

  const active = chapters.find((chapter) => chapter.id === activeId);
  const label = t('caseStudy.chapters');

  return (
    <>
      {/* Progress line */}
      <div
        role="progressbar"
        aria-label={t('caseStudy.progress')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        className="fixed top-0 inset-x-0 h-1 z-50 pointer-events-none"
      >
        <div
          className="h-full bg-[var(--project-accent)]"
          // transform-origin follows the box, not the writing direction.
          style={{ transform: `scaleX(${progress})`, transformOrigin: isRtl ? '100% 50%' : '0% 50%' }}
        />
      </div>

      {chapters.length > 1 && (
        <>
          {/* Wide screens: the rail lives in the page margin. */}
          <nav
            aria-label={label}
            className="hidden 2xl:block fixed start-5 top-1/2 -translate-y-1/2 z-30 w-36"
          >
            <ol className="space-y-0.5 border-s border-[var(--border-subtle)]">
              {chapters.map((chapter) => {
                const isActive = chapter.id === activeId;
                return (
                  <li key={chapter.id}>
                    <a
                      href={`#${chapter.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex gap-2 -ms-px ps-3 py-1.5 border-s-2 type-ui-meta transition-colors ${
                        isActive
                          ? 'border-[var(--project-accent)] text-[var(--foreground)]'
                          : 'border-transparent text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`nums-tabular ${isActive ? 'text-[var(--project-accent)]' : ''}`}
                      >
                        {chapter.number}
                      </span>
                      <span className="line-clamp-2">{chapter.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Narrower screens: one bar with the current chapter; the rest on demand.
              It appears once the first chapter is reached, below the top bar where there is one. */}
          {active && (
            <details
              ref={menu}
              className="2xl:hidden group fixed top-2 md:top-20 inset-x-3 z-30 mx-auto max-w-md surface-floating rounded-2xl shadow-lg"
            >
              <summary className="flex items-center gap-2.5 min-h-11 px-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="type-ui-data text-[var(--project-accent)]">
                  {active.number}
                </span>
                <span className="type-ui-label text-[var(--foreground)] truncate">{active.title}</span>
                <span className="ms-auto flex items-center gap-1.5 type-ui-meta nums-tabular text-[var(--muted-foreground)] shrink-0">
                  {t('caseStudy.chapterOf', {
                    current: chapters.indexOf(active) + 1,
                    total: chapters.length,
                  })}
                  <Icon name="expand_more" size="xs" className="transition-transform group-open:rotate-180" />
                </span>
              </summary>
              <nav aria-label={label} className="px-2 pb-2">
                <ol>
                  {chapters.map((chapter) => (
                    <li key={chapter.id}>
                      <a
                        href={`#${chapter.id}`}
                        aria-current={chapter.id === activeId ? 'location' : undefined}
                        onClick={() => menu.current?.removeAttribute('open')}
                        className={`flex items-center gap-3 min-h-11 px-2.5 rounded-xl type-ui-body hover:bg-[var(--foreground)]/5 ${
                          chapter.id === activeId
                            ? 'text-[var(--foreground)]'
                            : 'text-[var(--muted-foreground)]'
                        }`}
                      >
                        <span aria-hidden="true" className="type-ui-data">
                          {chapter.number}
                        </span>
                        <span>{chapter.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>
          )}
        </>
      )}
    </>
  );
}
