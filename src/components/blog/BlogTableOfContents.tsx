'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import type { OutlineEntry } from '@/content/blog/markdown';
import { readShare } from './ReadingProgress';
import './reading.css';

interface BlogTableOfContentsProps {
  sections: OutlineEntry[];
  /** Id of the element that holds the article text; progress is measured against it. */
  articleId: string;
  readingMinutes: number;
}

/**
 * The outline beside an article on wide screens: the sections as plain words along a thin
 * line that fills as you read, and how many minutes are left.
 */
export default function BlogTableOfContents({ sections, articleId, readingMinutes }: BlogTableOfContentsProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const line = useRef<HTMLSpanElement>(null);
  const [activeId, setActiveId] = useState('');
  const [minutesLeft, setMinutesLeft] = useState(readingMinutes);

  useEffect(() => {
    const onScroll = () => {
      const share = readShare(articleId);
      if (line.current) line.current.style.transform = `scaleY(${share.toFixed(4)})`;
      setMinutesLeft(Math.ceil(readingMinutes * (1 - share)));
      // The last heading that has passed the top of the screen; none in the introduction.
      const passed = sections.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 180);
      setActiveId(passed[passed.length - 1]?.id ?? '');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [articleId, readingMinutes, sections]);

  if (sections.length === 0) return null;

  return (
    <nav aria-label={t('blog.onThisPage')} className="reading-contents">
      <span ref={line} className="reading-line" aria-hidden="true" />
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} aria-current={section.id === activeId ? 'location' : undefined}>
              <bdi>{section.title}</bdi>
            </a>
          </li>
        ))}
      </ol>
      {minutesLeft > 0 && <p className="nums-tabular">{t('blog.minutesLeft', { minutes: minutesLeft })}</p>}
    </nav>
  );
}
