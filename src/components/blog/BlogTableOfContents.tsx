'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Icon from '@/components/ui/Icon';

interface TocItem {
  id: string;
  title: string;
  index: number;
}

function extractSections(content: string): TocItem[] {
  const splitPattern = /Chapter\s+|^##\s+/im;
  if (!content.match(splitPattern)) return [];
  const parts = content.split(splitPattern);
  return parts.slice(1).map((section, idx) => {
    const titleMatch = section.match(/^(.*?)\n/);
    let rawTitle = titleMatch ? titleMatch[1].trim() : `Section ${idx + 1}`;
    const numberWordMatch = rawTitle.match(
      /^(zero|one|two|tow|three|four|five|six|seven|eight|nine|ten|\d+)[\s\-:.]*(.*)$/i
    );
    if (numberWordMatch && numberWordMatch[2].length > 0) {
      rawTitle = numberWordMatch[2].trim();
    }
    return {
      id: `section-${idx}`,
      title: rawTitle,
      index: idx + 1,
    };
  });
}

export default function BlogTableOfContents({ content }: { content: string }) {
  const { locale } = useLanguage();
  const sections = useMemo(() => extractSections(content), [content]);
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))));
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
  }, [sections]);

  if (sections.length === 0) return null;

  const headingLabel =
    locale === 'fi' ? 'Sisällysluettelo' : locale === 'ar' ? 'فهرس المقال' : 'On This Page';
  const progressLabel =
    locale === 'fi' ? 'Lukutilanne' : locale === 'ar' ? 'تقدم القراءة' : 'Reading Progress';

  return (
    <aside aria-label={headingLabel} className="sticky top-28 space-y-4">
      <div className="surface-panel rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="editorial-kicker text-[10px]">{headingLabel}</span>
          <span className="font-mono-tabular text-[11px] text-[var(--muted-foreground)]">
            {scrollPct}%
          </span>
        </div>

        {/* Progress Track */}
        <div
          aria-label={progressLabel}
          className="h-1 w-full rounded-full bg-[var(--surface-2)] overflow-hidden mb-4"
        >
          <div
            className="h-full bg-[var(--primary)] transition-[width] duration-150"
            style={{ width: `${scrollPct}%` }}
          />
        </div>

        <nav>
          <ul className="space-y-1.5">
            {sections.map((sec) => {
              const active = sec.id === activeId;
              return (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className={`flex items-start gap-2.5 px-2.5 py-1.5 rounded-xl text-xs transition-colors ${
                      active
                        ? 'bg-[var(--primary)]/12 text-[var(--primary)] font-semibold'
                        : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/5'
                    }`}
                  >
                    <span className="font-mono-tabular text-[10px] mt-0.5 opacity-70">
                      0{sec.index}
                    </span>
                    <span className="leading-snug">{sec.title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center gap-2 text-[11px] text-[var(--muted-foreground)]">
          <Icon name="auto_stories" size="xs" tone="primary" />
          <span>{sections.length} chapters</span>
        </div>
      </div>
    </aside>
  );
}
