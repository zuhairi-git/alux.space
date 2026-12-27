import React from 'react';
import type { MeetingsSlide, PrinciplesSlide } from '@/content/portfolio/healthcare-prioritization/deck/types';
import { SlideHeading, type SlideProps } from './SlideFrame';

type InPart<Slide> = SlideProps<Slide> & { part?: string };

export function Meetings({ slide, titleId, part }: InPart<MeetingsSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part}>
        {slide.title}
      </SlideHeading>
      {/* One line leads from the first meeting through the second to the decision. */}
      <div className="flex-1 grid @4xl/deck:grid-cols-[1fr_1fr_22cqi]">
        {slide.items.map((meeting) => (
          <div
            key={meeting.title}
            className="rule-t-strong flex flex-col gap-3 pt-4 pb-8 @4xl/deck:gap-[1cqi] @4xl/deck:pe-[3cqi] @4xl/deck:pt-[1.4cqi] @4xl/deck:pb-0"
          >
            <h3 className="type-h2">{meeting.title}</h3>
            <p className="type-body-sm text-[var(--muted-foreground)]">{meeting.who}</p>
            <p className="type-body font-semibold">{meeting.text}</p>
            <ul className="type-body">
              {meeting.points.map((point) => (
                <li key={point} className="rule-t py-2 @4xl/deck:py-[0.7cqi]">
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="deck-mark p-5 type-h2 @4xl/deck:p-[1.6cqi]">{slide.decision}</p>
      </div>
      <p className="type-body @4xl/deck:max-w-[76cqi]">{slide.outcome}</p>
    </>
  );
}

export function Principles({ slide, titleId, part }: InPart<PrinciplesSlide>) {
  return (
    <>
      <div className="flex flex-col gap-[0.75rem] @4xl/deck:gap-[1.6cqi]">
        <SlideHeading id={titleId} part={part} size="type-display">
          {slide.title}
        </SlideHeading>
        <p className="type-lead @4xl/deck:max-w-[60cqi]">{slide.lead}</p>
      </div>
      <ul className="mt-auto grid gap-6 @4xl/deck:grid-cols-3 @4xl/deck:gap-[2.4cqi]">
        {slide.items.map((item) => (
          <li key={item.title} className="rule-t-strong flex flex-col gap-2 pt-3 @4xl/deck:gap-[0.8cqi] @4xl/deck:pt-[1.2cqi]">
            <h3 className="type-h2">{item.title}</h3>
            <p className="type-body">{item.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
