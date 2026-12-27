import React from 'react';
import type { AgendaSlide, ClosingSlide, StatementSlide, TitleSlide } from '@/content/portfolio/healthcare-prioritization/deck/types';
import { fillTitle } from '@/utils/title-size';
import { SlideHeading, type SlideProps } from './SlideFrame';

export function Title({ slide, titleId }: SlideProps<TitleSlide>) {
  return (
    <div className="flex-1 flex flex-col justify-between gap-[var(--deck-gap)]">
      <p className="type-lead">{slide.label}</p>
      <div className="flex flex-col gap-[var(--deck-gap)]">
        <SlideHeading id={titleId} size="type-title" className="@container" style={fillTitle(slide.title, 28)}>
          {slide.title}
        </SlideHeading>
        <div className="rule-t-strong grid gap-4 pt-4 @4xl/deck:grid-cols-[8fr_4fr] @4xl/deck:gap-[3cqi] @4xl/deck:pt-[1.4cqi]">
          <p className="type-lead">{slide.lead}</p>
          <p className="type-body @4xl/deck:text-end">{slide.author}</p>
        </div>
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
      <SlideHeading id={titleId} size="type-display">
        {slide.title}
      </SlideHeading>
      <ol className="ruled-list rule-b flex flex-col">
        {slide.items.map((item) => {
          const target = numberOf(item.slide);
          return (
            <li key={item.slide} className="flex-1">
              {/* A plain anchor, so it also works while every slide is on the page. */}
              <a
                href={`#slide-${target}`}
                data-slide-to={target}
                className="group h-full min-h-11 grid grid-cols-[1fr_auto] items-baseline gap-x-[1.25rem] py-4 @4xl/deck:py-[1.6cqi]"
              >
                <span className="flex flex-col gap-[0.35em]">
                  <span className="type-h2">
                    <span className="mark-sweep">{item.title}</span>
                  </span>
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
      <SlideHeading id={titleId} part={part} size="type-title">
        {slide.title}
      </SlideHeading>
      <p className="type-lead mt-auto @4xl/deck:ms-auto @4xl/deck:max-w-[40cqi]">{slide.text}</p>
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
        <SlideHeading id={titleId} size="type-title">
          {slide.title}
        </SlideHeading>
        <p className="type-h2 font-normal">{slide.invitation}</p>
      </div>
      <div className="rule-t-strong grid gap-[var(--deck-gap)] pt-[var(--deck-gap)] @4xl/deck:grid-cols-[7fr_4fr] @4xl/deck:items-end">
        <p className="type-lead">{slide.text}</p>
        {children}
      </div>
    </div>
  );
}
