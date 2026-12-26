'use client';

import React, { useId, useRef, useSyncExternalStore, type CSSProperties } from 'react';
import TrackedLink from '@/components/TrackedLink';
import { PASS, useScrollProgress } from '@/design-system/space/scroll';
import Found from './Found';
import type { GalleryCopy, Stretch, Work } from './Gallery';
import { hang, type Place } from './hang';

const never = () => () => {};

interface Opens {
  words: GalleryCopy;
  query: string;
  /** The work whose label is open. */
  open: string | null;
  setOpen: (slug: string) => void;
  toggle: (event: React.MouseEvent<HTMLElement>, slug: string) => void;
}

/** One work: the picture, its name, a line, and a label that opens. */
function Hung({ work, place, words, query, open, setOpen, toggle }: { work: Work; place: Place } & Opens) {
  const spot = useRef<HTMLLIElement>(null);
  const moving = useRef<HTMLDivElement>(null);
  const middle = useRef<number | null>(null);
  // aria-expanded only where this script keeps it true to the label.
  const running = useSyncExternalStore(never, () => true, () => false);
  const lang = work.untranslated ? 'en' : undefined;

  // What hangs closer to you passes a little faster.
  useScrollProgress(
    spot,
    (progress, level) => {
      const piece = moving.current;
      if (!piece) return;
      if (progress === null) {
        piece.removeAttribute('style');
        return;
      }
      // What is on the screen on arrival stays where it is until you move.
      middle.current ??= window.scrollY < 4 && progress > 0 ? progress : 0.5;
      const way = (middle.current - progress) * 2;
      piece.style.setProperty('--slide', `${(way * place.near * (level === 'full' ? 64 : 20)).toFixed(1)}px`);
      piece.style.setProperty('--slide-second', `${(way * (level === 'full' ? 34 : 10)).toFixed(1)}px`);
    },
    { range: PASS, settle: 120 },
  );

  return (
    <li
      ref={spot}
      id={work.slug}
      className="work"
      data-shape={work.shape}
      data-large={place.large || undefined}
      data-beside={place.beside || undefined}
      data-phone-drop={place.phoneDrop || undefined}
      style={
        {
          '--column': place.span.join(' / '),
          '--row': place.row,
          '--drop': place.drop,
          '--near': place.near,
          '--phone-column': place.phone.join(' / '),
          '--phone-row': place.phoneRow + 1,
        } as CSSProperties
      }
    >
      <div ref={moving} className="work-hang">
        <div className="work-piece">{work.picture}</div>
        <div className="work-text">
          <h3>
            <TrackedLink href={work.href} event={['portfolio_card_click', 'portfolio', work.title]} lang={lang}>
              <Found text={work.title} query={query} />
            </TrackedLink>
          </h3>
          <p>
            <Found text={work.line} query={query} />
          </p>
          <details
            name="works"
            open={open === work.slug}
            // The browser opens a label by itself for "find in page".
            onToggle={(event) => {
              if (event.currentTarget.open) setOpen(work.slug);
            }}
          >
            <summary aria-expanded={running ? open === work.slug : undefined} onClick={(event) => toggle(event, work.slug)}>
              <span className="sr-only">
                {words.more} {work.title}:{' '}
              </span>
              <span>
                <span lang={lang}>
                  <Found text={work.kind} query={query} />
                </span>
                <span className="whitespace-nowrap">
                  {work.year && <>&nbsp;· {work.year}</>}
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M1 8h14" />
                    <path d="M8 1v14" />
                  </svg>
                </span>
              </span>
            </summary>
            {work.label}
          </details>
        </div>
      </div>
    </li>
  );
}

/** A stretch of the wall with the works that hang on it. */
export default function Wall({ stretch, ...opens }: { stretch: Stretch } & Opens) {
  const id = useId();
  const places = hang(stretch.works, !stretch.quiet);
  const beside = places.find((place) => place.beside);
  return (
    <section aria-labelledby={id} className="stretch" data-titled={!stretch.quiet || undefined}>
      <h2 id={id} className={stretch.quiet ? 'sr-only' : 'stretch-title'} style={{ '--column': `1 / ${beside ? beside.span[0] : 13}` } as CSSProperties}>
        {stretch.title}
      </h2>
      <ul>
        {stretch.works.map((work, index) => (
          <Hung key={work.slug} work={work} place={places[index]} {...opens} />
        ))}
      </ul>
    </section>
  );
}
