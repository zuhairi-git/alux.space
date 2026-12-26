'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';
import { useLanguage } from '@/context/LanguageContext';
import { markGround } from '@/design-system/space/stops';
import { useTranslations } from '@/hooks/useTranslations';

interface ChapterRailProps {
  chapters: { id: string; title: string }[];
}

/** How far down the screen a chapter's top has to be for the chapter to count as reached. */
const READING_LINE = 220;

/** What the scroll says: the chapter being read (-1 above the first one), and how far through it you are. */
function readPlace(chapters: ChapterRailProps['chapters']) {
  const tops = chapters.map(({ id }) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity);
  const index = tops.findLastIndex((top) => top <= READING_LINE);
  if (index < 0) return { index, through: 0 };
  const last = document.getElementById(chapters[index].id)!.getBoundingClientRect().bottom;
  const end = index + 1 < tops.length ? tops[index + 1] : last - window.innerHeight * 0.5;
  return { index, through: Math.min(1, Math.max(0, (READING_LINE - tops[index]) / Math.max(1, end - tops[index]))) };
}

/**
 * The chapters of a case study as a path along the wall: a plank for each, with its name, and
 * a lantern at the one you are reading. From the large breakpoint it stands at the start side
 * of the text. Below that it is one line under the site header, which appears with the first
 * chapter and opens the rest.
 */
export default function ChapterRail({ chapters }: ChapterRailProps) {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);
  const menu = useRef<HTMLDetailsElement>(null);
  const path = useRef<HTMLOListElement>(null);
  const [index, setIndex] = useState(-1);
  const label = t('caseStudy.chapters');

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      markGround();
      const { index: at, through } = readPlace(chapters);
      setIndex(at);
      for (const element of [path.current, menu.current]) {
        element?.style.setProperty('--at', chapters.length > 1 ? (Math.max(0, at) / (chapters.length - 1)).toFixed(4) : '0');
        element?.style.setProperty('--through', ((Math.max(0, at) + through) / chapters.length).toFixed(4));
      }
      // A window or a bench as wide as the page passes in front of the path.
      const own = path.current?.getBoundingClientRect();
      const covered = !!own?.width && Array.from(document.querySelectorAll('[data-wide]')).some((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top < own.bottom + 48 && bottom > own.top - 48;
      });
      path.current?.toggleAttribute('data-covered', covered);
    };
    const ask = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      for (const name of ['data-walking', 'data-at-wall']) document.documentElement.removeAttribute(name);
    };
  }, [chapters]);

  const links = (onClick?: () => void) =>
    chapters.map((chapter, position) => (
      <li key={chapter.id}>
        <a href={`#${chapter.id}`} aria-current={position === Math.max(index, 0) ? 'location' : undefined} onClick={onClick}>
          <span>{chapter.title}</span>
        </a>
      </li>
    ));

  return (
    <>
      <nav aria-label={label} className="case-rail">
        <ol ref={path}>{links()}</ol>
      </nav>

      <details ref={menu} className="case-bar" hidden={index < 0}>
        <summary>
          <span>{chapters[Math.max(index, 0)]?.title}</span>
          <span lang={locale}>
            {t('caseStudy.chapterOf', { current: Math.max(index, 0) + 1, total: chapters.length })}
            <Icon name="expand_more" size="xs" />
          </span>
        </summary>
        <nav aria-label={label}>
          <ol>{links(() => menu.current?.removeAttribute('open'))}</ol>
        </nav>
      </details>
    </>
  );
}
