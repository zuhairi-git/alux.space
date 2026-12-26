import React from 'react';
import type { AgendaSlide, ClosingSlide, StatementSlide, TitleSlide } from '@/content/portfolio/healthcare-prioritization/deck/types';
import ProjectCover from '../../ProjectCover';
import { SlideHeading, type SlideProps } from './SlideFrame';

export function Title({ slide, titleId }: SlideProps<TitleSlide>) {
  return (
    <div className="deck-bleed -my-[var(--deck-pad)] flex-1 grid grid-rows-[auto_1fr] @4xl/deck:grid-rows-1 @4xl/deck:grid-cols-[7fr_5fr]">
      <ProjectCover
        slug="healthcare-prioritization"
        className="relative min-h-44 @4xl/deck:min-h-0 @4xl/deck:order-2"
      />
      <div className="flex flex-col justify-end gap-[var(--deck-gap)] p-[var(--deck-pad)]">
        <p className="editorial-kicker @4xl/deck:mb-auto">{slide.label}</p>
        <h2 id={titleId} className="type-display project-title">
          {slide.title}
        </h2>
        <p className="type-lead measure-lead text-[var(--muted-foreground)]">{slide.lead}</p>
        <p className="type-body">{slide.author}</p>
      </div>
    </div>
  );
}

export function Agenda({
  slide,
  titleId,
  numberOf,
}: SlideProps<AgendaSlide> & { numberOf: (key: string) => number }) {
  return (
    <div className="flex-1 grid content-start gap-[var(--deck-gap)] @4xl/deck:grid-cols-[4fr_7fr] @4xl/deck:content-stretch">
      <h2 id={titleId} className="type-display project-title">
        {slide.title}
      </h2>
      <ol className="flex flex-col @4xl/deck:justify-between">
        {slide.items.map((item, index) => {
          const target = numberOf(item.slide);
          return (
            <li key={item.slide} className="flex-1 border-t border-[var(--border-strong)]">
              {/* A plain anchor, so it also works while every slide is on the page. */}
              <a
                href={`#slide-${target}`}
                data-slide-to={target}
                className="group h-full min-h-11 grid grid-cols-[2ch_1fr_auto] items-baseline gap-x-[1.25rem] @4xl/deck:gap-x-[2cqi] py-4 @4xl/deck:py-[1.7cqi]"
              >
                <span aria-hidden="true" className="type-h3 text-[var(--project-accent)]">
                  {index + 1}
                </span>
                <span className="flex flex-col gap-[0.35em]">
                  <span className="type-h2 transition-colors group-hover:text-[var(--project-accent)]">{item.title}</span>
                  <span className="type-body text-[var(--muted-foreground)]">{item.text}</span>
                </span>
                <span aria-hidden="true" className="type-body nums-tabular text-[var(--muted-foreground)]">
                  {target}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Statement({ slide, titleId, part }: SlideProps<StatementSlide> & { part?: string }) {
  return (
    <>
      <SlideHeading id={titleId} part={part} size="type-display" className="gap-[var(--deck-gap)] @4xl/deck:max-w-[78cqi]">
        {slide.title}
      </SlideHeading>
      <p className="type-lead measure-lead mt-auto @4xl/deck:ms-auto @4xl/deck:max-w-[40cqi]">{slide.text}</p>
    </>
  );
}

export function Closing({
  slide,
  titleId,
  children,
}: SlideProps<ClosingSlide> & { children?: React.ReactNode }) {
  return (
    <div className="flex-1 flex flex-col justify-between gap-[var(--deck-gap)]">
      <div className="flex flex-col gap-[0.5em]">
        <h2 id={titleId} className="type-display project-title">
          {slide.title}
        </h2>
        <p className="type-h2">{slide.invitation}</p>
      </div>
      <div className="grid gap-[var(--deck-gap)] border-t border-current/40 pt-[var(--deck-gap)] @4xl/deck:grid-cols-[7fr_4fr] @4xl/deck:items-end">
        <p className="type-lead">{slide.text}</p>
        {children}
      </div>
    </div>
  );
}
