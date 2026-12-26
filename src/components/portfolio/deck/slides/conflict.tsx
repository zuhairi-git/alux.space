import React from 'react';
import type {
  ActionsSlide,
  SidesSlide,
  StepsSlide,
} from '@/content/portfolio/healthcare-prioritization/deck/types';
import Icon from '@/components/ui/Icon';
import { SlideHeading, type SlideProps } from './SlideFrame';

type InPart<Slide> = SlideProps<Slide> & { part?: string };

export function Sides({ slide, titleId, part }: InPart<SidesSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part}>
        {slide.title}
      </SlideHeading>
      {/* Two equal halves, edge to edge: neither side is drawn as the right one. */}
      <div className="deck-bleed flex-1 grid @4xl/deck:grid-cols-2">
        {slide.sides.map((side, index) => (
          <div
            key={side.name}
            className={`deck-tinted flex flex-col gap-4 @4xl/deck:gap-[1.8cqi] p-[var(--deck-pad)] @4xl/deck:py-[2.6cqi] ${
              index === 0
                ? 'bg-[var(--surface-2)]'
                : 'bg-[var(--project-tint)] border-t @4xl/deck:border-t-0 @4xl/deck:border-s border-[var(--project-rule)]'
            }`}
          >
            <h3 className="type-h3 text-[var(--project-accent)]">{side.name}</h3>
            <blockquote className="type-h2">{side.position}</blockquote>
            <ul className="mt-auto flex flex-wrap gap-x-[2em] gap-y-1 type-body">
              {side.pressures.map((pressure) => (
                <li key={pressure} className="border-t-2 border-[var(--project-accent)] pt-2 flex-1 @4xl/deck:min-h-[calc(2lh+0.6rem)]">
                  {pressure}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="type-h3">{slide.question}</p>
    </>
  );
}

export function Steps({ slide, titleId, part }: InPart<StepsSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part}>
        {slide.title}
      </SlideHeading>
      <ol className="flex-1 grid @4xl/deck:grid-cols-4">
        {slide.items.map((step, index) => (
          <li
            key={step.title}
            className="relative flex flex-col gap-3 @4xl/deck:gap-[1cqi] border-s-2 @4xl/deck:border-s-0 @4xl/deck:border-t-2 border-[var(--project-rule)] ps-6 @4xl/deck:ps-0 @4xl/deck:pe-[2.4cqi] pb-8 @4xl/deck:pb-0 @4xl/deck:pt-[1.9cqi] last:pb-0 last:pe-0"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 -start-px size-4 -translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-[var(--project-accent)] @4xl/deck:size-[1.4cqi] @4xl/deck:-top-px @4xl/deck:start-0 @4xl/deck:-translate-y-1/2 @4xl/deck:translate-x-0 @4xl/deck:rtl:translate-x-0"
            />
            <h3 className="type-h3 flex flex-col gap-[0.3em] -mt-1 @4xl/deck:mt-0">
              <span aria-hidden="true" className="type-metric text-[var(--project-accent)]">
                {index + 1}
              </span>
              {step.title}
            </h3>
            {step.text && <p className="type-body">{step.text}</p>}
            {step.points && (
              <dl className="type-body flex flex-col gap-2 @4xl/deck:gap-[0.7cqi]">
                {step.points.map((point) => (
                  <div key={point.term}>
                    <dt className="font-semibold">{point.term}</dt>
                    <dd className="text-[var(--muted-foreground)]">{point.text}</dd>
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

function ActionNumber({ children }: { children: number }) {
  return (
    <span aria-hidden="true" className="type-metric">
      {children}
    </span>
  );
}

export function Actions({ slide, titleId, part }: InPart<ActionsSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part} size="type-h2">
        {slide.title}
      </SlideHeading>
      {/* Two lanes run side by side and meet at one gate. */}
      <ol className="flex-1 grid gap-3 @4xl/deck:gap-x-0 @4xl/deck:gap-y-[1.4cqi] @4xl/deck:grid-cols-[8fr_4fr] @4xl/deck:grid-rows-2">
        {slide.lanes.map((lane, index) => (
          <li
            key={lane.owner}
            className="deck-tinted grid grid-cols-[auto_1fr] @4xl/deck:grid-cols-[4cqi_14cqi_1fr_auto] items-center gap-x-4 gap-y-1 @4xl/deck:gap-x-[1.6cqi] rounded-s-[var(--radius-lg)] @max-4xl/deck:rounded-e-[var(--radius-lg)] bg-[var(--project-tint)] p-5 @4xl/deck:px-[2cqi] @4xl/deck:py-[1.6cqi]"
          >
            <span className="text-[var(--project-accent)]">
              <ActionNumber>{index + 1}</ActionNumber>
            </span>
            <h3 className="type-h3">{lane.owner}</h3>
            <p className="type-body col-span-2 @4xl/deck:col-span-1">{lane.text}</p>
            <Icon
              name="arrow_forward"
              className="rtl-mirror hidden! @4xl/deck:inline-flex! type-h2 text-[var(--project-accent)]"
            />
          </li>
        ))}
        <li className="flex flex-col gap-2 @4xl/deck:gap-[1cqi] rounded-[var(--radius-lg)] deck-accent p-5 @4xl/deck:p-[2.2cqi] @4xl/deck:col-start-2 @4xl/deck:row-start-1 @4xl/deck:row-span-2">
          <ActionNumber>{3}</ActionNumber>
          <h3 className="type-h2 @4xl/deck:mt-auto">{slide.gate.title}</h3>
          <p className="type-body">{slide.gate.text}</p>
        </li>
      </ol>
      <p className="type-lead @4xl/deck:max-w-[70cqi]">{slide.outcome}</p>
    </>
  );
}
