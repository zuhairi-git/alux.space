import React from 'react';
import type { MeetingsSlide, PrinciplesSlide } from '@/content/portfolio/healthcare-prioritization/deck/types';
import Icon from '@/components/ui/Icon';
import { SlideHeading, type SlideProps } from './SlideFrame';

type InPart<Slide> = SlideProps<Slide> & { part?: string };

function Arrow() {
  return (
    <Icon
      name="arrow_forward"
      className="rtl-mirror type-h1 self-center justify-self-center rotate-90 rtl:-rotate-90 @4xl/deck:rotate-0 @4xl/deck:rtl:rotate-0 text-[var(--project-accent)]"
    />
  );
}

export function Meetings({ slide, titleId, part }: InPart<MeetingsSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part}>
        {slide.title}
      </SlideHeading>
      <div className="flex-1 grid gap-4 @4xl/deck:gap-[1.6cqi] @4xl/deck:grid-cols-[1fr_auto_1fr_auto_auto]">
        {slide.items.map((meeting, index) => (
          <React.Fragment key={meeting.title}>
            <div className="flex flex-col gap-3 @4xl/deck:gap-[1.1cqi] border-t-2 border-[var(--project-accent)] pt-4 @4xl/deck:pt-[1.6cqi]">
              <h3 className="flex gap-[0.5em] type-h2">
                <span aria-hidden="true" className="text-[var(--project-accent)]">
                  {index + 1}
                </span>
                {meeting.title}
              </h3>
              <p className="type-body-sm text-[var(--muted-foreground)]">{meeting.who}</p>
              <p className="type-body font-semibold">{meeting.text}</p>
              <ul className="type-body flex flex-col">
                {meeting.points.map((point) => (
                  <li key={point} className="border-t border-[var(--border-strong)] py-2 @4xl/deck:py-[0.7cqi]">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <Arrow />
          </React.Fragment>
        ))}
        <p className="flex items-center justify-center text-center rounded-[var(--radius-lg)] deck-accent p-6 @4xl/deck:p-[1.6cqi] type-h3 @4xl/deck:w-[18cqi]">
          {slide.decision}
        </p>
      </div>
      <p className="type-body @4xl/deck:max-w-[76cqi]">{slide.outcome}</p>
    </>
  );
}

export function Principles({ slide, titleId, part }: InPart<PrinciplesSlide>) {
  return (
    <>
      <div className="flex flex-col gap-[0.75rem] @4xl/deck:gap-[1.4cqi]">
        <SlideHeading id={titleId} part={part} size="type-display">
          {slide.title}
        </SlideHeading>
        <p className="type-lead text-[var(--muted-foreground)] @4xl/deck:max-w-[60cqi]">{slide.lead}</p>
      </div>
      <ul className="mt-auto grid gap-6 @4xl/deck:gap-0 @4xl/deck:grid-cols-3">
        {slide.items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-2 @4xl/deck:gap-[1cqi] border-s-2 border-[var(--project-accent)] ps-4 @4xl/deck:ps-[1.8cqi] @4xl/deck:pe-[2.4cqi]"
          >
            <h3 className="type-h2">{item.title}</h3>
            <p className="type-body">{item.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
