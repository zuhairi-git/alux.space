'use client';

import React, { useCallback, useRef, useState } from 'react';
import Button, { ButtonIcon } from '@/components/ui/Button';
import { LiveRegion } from '@/components/ui/LiveRegion';
import type { DeckLabels } from '@/content/portfolio/healthcare-prioritization/deck/types';
import DeckPanel from './DeckPanel';
import ExportMenu from './ExportMenu';
import { useDeckInput } from './use-deck-input';
import { useDeckSlide } from './use-deck-slide';
import { useFullscreen } from './use-fullscreen';
import { useLightPrint } from './use-light-print';

interface DeckPlayerProps {
  labels: DeckLabels;
  /** Slide titles in order, in the language of the slides. */
  titles: string[];
  language: string;
  /** Set where the slides are not in the language of the page. */
  slidesLang?: string;
  slidesDir?: 'ltr' | 'rtl';
  children: React.ReactNode;
}

/** The controls around the slides. The slides are its children, drawn on the server. */
export default function DeckPlayer({ labels, titles, language, slidesLang, slidesDir, children }: DeckPlayerProps) {
  const root = useRef<HTMLElement>(null);
  const total = titles.length;
  const [message, setMessage] = useState('');
  const { current, go, shown } = useDeckSlide(root, total);
  const fullscreen = useFullscreen(root);
  useLightPrint();

  const show = useCallback(
    (target: number) => {
      const before = shown.current;
      go(target);
      const slide = shown.current;
      if (slide === before) return;
      setMessage(
        labels.announcement
          .replace('{{current}}', String(slide))
          .replace('{{total}}', String(total))
          .replace('{{title}}', titles[slide - 1]),
      );
    },
    [go, shown, labels, titles, total],
  );

  useDeckInput({ root, shown, total, go: show, toggleFullscreen: fullscreen.toggle });

  const isFirst = current === 1;
  const isLast = current === total;

  return (
    <section ref={root} aria-label={labels.region} aria-describedby="deck-keys" tabIndex={-1} className="deck">
      <div
        className="deck-stage deck-measure"
        lang={slidesLang}
        dir={slidesDir}
        onClick={(event) => {
          const link = (event.target as HTMLElement).closest<HTMLElement>('[data-slide-to]');
          if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
          event.preventDefault();
          show(Number(link.dataset.slideTo));
        }}
      >
        {children}
      </div>

      <div className="deck-controls deck-measure flex flex-wrap items-center justify-between gap-x-6 py-1">
        <div className="-ms-2 flex items-center gap-1">
          {/* Not `disabled`: that would drop keyboard focus at either end. */}
          <Button
            variant="icon"
            aria-label={labels.previous}
            aria-disabled={isFirst}
            onClick={() => show(current - 1)}
            className={isFirst ? 'opacity-40' : ''}
          >
            <ButtonIcon name="chevron_left" emphasis="icon-only" className="rtl-mirror" />
          </Button>
          <p dir="ltr" className="type-body font-semibold nums-tabular min-w-[4.5ch] text-center" aria-hidden="true">
            {current} / {total}
          </p>
          <Button
            variant="icon"
            aria-label={labels.next}
            aria-disabled={isLast}
            onClick={() => show(current + 1)}
            className={isLast ? 'opacity-40' : ''}
          >
            <ButtonIcon name="chevron_right" emphasis="icon-only" className="rtl-mirror" />
          </Button>
        </div>

        <div className="flex items-center gap-x-4 sm:gap-x-7">
          <DeckPanel label={labels.allSlides}>
            {(close) => (
              <ol lang={slidesLang} dir={slidesDir}>
                {titles.map((title, index) => (
                  <li key={index} className="border-t border-[var(--border-strong)] first:border-t-0">
                    <Button
                      variant="tertiary"
                      aria-current={index + 1 === current ? 'true' : undefined}
                      onClick={() => {
                        show(index + 1);
                        close();
                      }}
                      className="deck-row deck-row--numbered"
                    >
                      <span aria-hidden="true" className="nums-tabular text-end text-[var(--muted-foreground)]">
                        {index + 1}
                      </span>
                      <span>
                        <span className="mark-sweep">{title}</span>
                      </span>
                    </Button>
                  </li>
                ))}
              </ol>
            )}
          </DeckPanel>
          <ExportMenu labels={labels} language={language} root={root} announce={setMessage} />
          {fullscreen.supported && (
            <Button variant="tertiary" onClick={fullscreen.toggle}>
              {fullscreen.active ? labels.closeFullscreen : labels.openFullscreen}
            </Button>
          )}
        </div>
      </div>

      <p id="deck-keys" className="deck-keys deck-measure type-body-sm text-[var(--muted-foreground)]">
        {labels.keys}
      </p>
      <LiveRegion message={message} />
    </section>
  );
}
