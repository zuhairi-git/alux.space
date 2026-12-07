'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import Icon from '@/components/ui/Icon';
import type { OutlineEntry } from '@/content/blog/markdown';

interface BlogTableOfContentsProps {
  sections: OutlineEntry[];
  /** Id of the element that holds the article text; progress is measured against it. */
  articleId: string;
  readingMinutes: number;
}

/**
 * The sticky rail beside an article on wide screens: the numbered sections,
 * the active one, and how much reading is left.
 */
export default function BlogTableOfContents({
  sections,
  articleId,
  readingMinutes,
}: BlogTableOfContentsProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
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
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.getBoundingClientRect().top <= 180) {
          setActiveId(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [articleId, sections]);

  if (sections.length === 0) return null;

  const percent = Math.round(progress * 100);
  const minutesLeft = Math.ceil(readingMinutes * (1 - progress));

  return (
    <aside aria-label={t('blog.onThisPage')} className="sticky top-28 space-y-4">
      <div className="surface-panel rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="editorial-kicker">{t('blog.onThisPage')}</span>
          <span className="type-ui-data text-[var(--muted-foreground)]">{percent}%</span>
        </div>

        {/* Progress Track */}
        <div
          role="progressbar"
          aria-label={t('blog.readingProgress')}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="h-1 w-full rounded-full bg-[var(--surface-2)] overflow-hidden mb-4"
        >
          <div
            className="h-full bg-[var(--primary)] transition-[width] duration-150"
            style={{ width: `${percent}%` }}
          />
        </div>

        <nav aria-label={t('blog.onThisPage')}>
          <ol className="space-y-1">
            {sections.map((section) => {
              const active = section.id === activeId;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={active ? 'location' : undefined}
                    className={`flex items-start gap-2.5 px-2.5 py-1.5 rounded-xl type-ui-label transition-colors ${
                      active
                        ? 'bg-[var(--primary)]/12 text-[var(--primary)]'
                        : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5'
                    }`}
                  >
                    <span aria-hidden="true" className="type-ui-data">
                      {String(section.number).padStart(2, '0')}
                    </span>
                    <span>{section.title}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        {minutesLeft > 0 && (
          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2 type-ui-meta nums-tabular text-[var(--muted-foreground)]">
            <Icon name="schedule" size="xs" tone="primary" />
            <span>{t('blog.minutesLeft', { minutes: minutesLeft })}</span>
          </div>
        )}
      </div>
    </aside>
  );
}
