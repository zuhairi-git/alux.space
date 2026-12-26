import React from 'react';
import type {
  ActionsSlide,
  SidesSlide,
  StepsSlide,
} from '@/content/portfolio/healthcare-prioritization/deck/types';
import Mark from '@/components/ui/Mark';
import { SlideHeading, type SlideProps } from './SlideFrame';

type InPart<Slide> = SlideProps<Slide> & { part?: string };

export function Sides({ slide, titleId, part }: InPart<SidesSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part}>
        {slide.title}
      </SlideHeading>
      {/* Two equal halves with one line between them: neither side is drawn as the right one. */}
      <div className="flex-1 grid @4xl/deck:grid-cols-2">
        {slide.sides.map((side) => (
          <div
            key={side.name}
            className="deck-side flex flex-col gap-4 py-6 @4xl/deck:gap-[1.6cqi] @4xl/deck:py-0"
          >
            <h3 className="type-h3">{side.name}</h3>
            <blockquote className="type-h2 font-normal">{side.position}</blockquote>
            <ul className="ruled-list mt-auto type-body">
              {side.pressures.map((pressure) => (
                <li key={pressure} className="py-2 @4xl/deck:py-[0.7cqi]">
                  {pressure}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="type-h2">
        <Mark>{slide.question}</Mark>
      </p>
    </>
  );
}

export function Steps({ slide, titleId, part }: InPart<StepsSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part}>
        {slide.title}
      </SlideHeading>
      {/* Hung on one line, from the first step to the last. */}
      <ol className="deck-line flex-1 grid gap-8 @4xl/deck:grid-cols-4 @4xl/deck:gap-[2.4cqi]">
        {slide.items.map((step) => (
          <li key={step.title} className="flex flex-col gap-3 @4xl/deck:gap-[1.2cqi]">
            <h3 className="type-h3">{step.title}</h3>
            {step.text && <p className="type-body">{step.text}</p>}
            {step.points && (
              <dl className="type-body flex flex-col gap-2 @4xl/deck:gap-[0.7cqi]">
                {step.points.map((point) => (
                  <div key={point.term}>
                    <dt className="font-semibold">{point.term}</dt>
                    <dd>{point.text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ol>
    </>
  );
}

export function Actions({ slide, titleId, part }: InPart<ActionsSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part} size="type-h2">
        {slide.title}
      </SlideHeading>
      {/* Two lanes run side by side, and their lines meet at one gate. */}
      <ol className="flex-1 grid @4xl/deck:grid-cols-[8fr_4fr] @4xl/deck:grid-rows-2">
        {slide.lanes.map((lane) => (
          <li
            key={lane.owner}
            className="rule-t-strong grid content-start gap-x-[2cqi] gap-y-1 py-5 @4xl/deck:grid-cols-[18cqi_1fr] @4xl/deck:py-[1.4cqi] @4xl/deck:pe-[3cqi]"
          >
            <h3 className="type-h2">{lane.owner}</h3>
            <p className="type-lead">{lane.text}</p>
          </li>
        ))}
        <li className="deck-mark flex flex-col gap-2 p-5 @4xl/deck:col-start-2 @4xl/deck:row-start-1 @4xl/deck:row-span-2 @4xl/deck:gap-[1cqi] @4xl/deck:p-[2cqi]">
          <h3 className="type-h2">{slide.gate.title}</h3>
          <p className="type-lead @4xl/deck:mt-auto">{slide.gate.text}</p>
        </li>
      </ol>
      <p className="type-lead @4xl/deck:max-w-[76cqi]">{slide.outcome}</p>
    </>
  );
}
