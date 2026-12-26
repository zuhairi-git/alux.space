'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import type { OutlineEntry } from '@/content/blog/markdown';

interface BlogTableOfContentsProps {
  sections: OutlineEntry[];
  /** Id of the element that holds the article text; progress is measured against it. */
  articleId: string;
  readingMinutes: number;
}

/**
 * The outline beside an article on wide screens: the sections as plain words,
 * the current one highlighted, and how much reading is left.
 */
export default function BlogTableOfContents({
  sections,
  articleId,
  readingMinutes,
}: BlogTableOfContentsProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const article = document.getElementById(articleId);
      if (article) {
        // 0 when the article's first line reaches the middle of the screen,
        // 1 when its last line does.
        const rect = article.getBoundingClientRect();
        const read = (window.innerHeight / 2 - rect.top) / Math.max(rect.height, 1);
        setProgress(Math.min(1, Math.max(0, read)));
      }
      // The last heading that has passed the top of the screen; none in the introduction.
      const passed = sections.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 180);
      setActiveId(passed[passed.length - 1]?.id ?? '');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [articleId, sections]);

  if (sections.length === 0) return null;

  const minutesLeft = Math.ceil(readingMinutes * (1 - progress));

  return (
    <nav aria-label={t('blog.onThisPage')} className="sticky top-24 type-body-sm">
      <ol>
        {sections.map((section) => {
          const active = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active ? 'location' : undefined}
                className={`flex min-h-11 items-center py-1.5 ${active ? 'font-semibold' : ''}`}
              >
                <span>
                  <bdi className="mark-sweep">{section.title}</bdi>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      {minutesLeft > 0 && (
        <p className="pt-4 nums-tabular text-quiet">{t('blog.minutesLeft', { minutes: minutesLeft })}</p>
      )}
    </nav>
  );
}
