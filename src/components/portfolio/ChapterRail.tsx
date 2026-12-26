'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';

interface ChapterRailProps {
  chapters: { id: string; title: string }[];
}

/** How far down the screen a chapter's top has to be for the chapter to count as reached. */
const READING_LINE = 200;

/** The position of the chapter being read; -1 above the first one. */
function useCurrentChapter(chapters: ChapterRailProps['chapters']): number {
  const [current, setCurrent] = useState(-1);
  useEffect(() => {
    const update = () => {
      const isReached = ({ id }: { id: string }) =>
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= READING_LINE;
      setCurrent(chapters.findLastIndex(isReached));
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [chapters]);
  return current;
}

/**
 * ChapterRail — the chapters of a case study, with the one being read under
 * the highlighter. From the large breakpoint it is a plain list at the start
 * side of the text. Below that it is one line under the site header, which
 * appears with the first chapter and opens the rest.
 */
export default function ChapterRail({ chapters }: ChapterRailProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const menu = useRef<HTMLDetailsElement>(null);
  const index = useCurrentChapter(chapters);
  const label = t('caseStudy.chapters');

  const links = (className: string, onClick?: () => void) =>
    chapters.map((chapter, position) => (
      <li key={chapter.id}>
        <a
          href={`#${chapter.id}`}
          aria-current={position === Math.max(index, 0) ? 'location' : undefined}
          onClick={onClick}
          className={`flex min-h-11 items-center py-1.5 aria-[current]:font-semibold ${className}`}
        >
          {/* The mark is on the text, so it follows a name over two lines. */}
          <span>
            <span className="mark-sweep">{chapter.title}</span>
          </span>
        </a>
      </li>
    ));

  return (
    <>
      <nav aria-label={label} className="pt-section max-lg:hidden">
        <ol className="sticky top-[calc(var(--header-height)+2rem)]">{links('type-caption')}</ol>
      </nav>

      {index >= 0 && (
        <details
          ref={menu}
          className="group fixed inset-x-0 top-[var(--header-height)] z-30 rule-b bg-[var(--background)] lg:hidden"
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-page type-body-sm [&::-webkit-details-marker]:hidden">
            <span className="truncate font-semibold">{chapters[index].title}</span>
            <span lang={locale} className="ms-auto flex shrink-0 items-center gap-1.5 nums-tabular text-[var(--muted-foreground)]">
              {t('caseStudy.chapterOf', { current: index + 1, total: chapters.length })}
              <Icon name="expand_more" size="xs" className="group-open:rotate-180" />
            </span>
          </summary>
          <nav aria-label={label} className="max-h-[70svh] overflow-y-auto px-page pb-3">
            <ol>{links('rule-t type-body', () => menu.current?.removeAttribute('open'))}</ol>
          </nav>
        </details>
      )}
    </>
  );
}
