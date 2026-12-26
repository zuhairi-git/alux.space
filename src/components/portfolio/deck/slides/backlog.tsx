import React from 'react';
import Mark from '@/components/ui/Mark';
import type {
  CriteriaSlide,
  RankedItem,
  RankingSlide,
  ReasonsSlide,
  RejectedSlide,
} from '@/content/portfolio/healthcare-prioritization/deck/types';
import { listText } from '../../list-text';
import { SlideHeading, type SlideProps } from './SlideFrame';

type InPart<Slide> = SlideProps<Slide> & { part?: string };

/** The heavier a priority, the larger its name. */
const WEIGHT_SIZE = { 3: 'type-display', 2: 'type-h1', 1: 'type-h2' } as const;

export function Criteria({ slide, titleId, part }: InPart<CriteriaSlide>) {
  return (
    <>
      <div className="grid gap-[var(--deck-gap)] @4xl/deck:grid-cols-[7fr_5fr] @4xl/deck:items-end">
        <SlideHeading id={titleId} part={part} size="type-h2">
          {slide.title}
        </SlideHeading>
        <p className="type-body">{slide.lead}</p>
      </div>
      <ol className="ruled-list rule-b mt-auto">
        {slide.items.map((item) => (
          <li
            key={item.label}
            className="flex flex-wrap items-baseline justify-between gap-x-6 py-3 @4xl/deck:py-[1cqi]"
          >
            <span className={WEIGHT_SIZE[item.weight]}>
              {item.weight === 3 ? <Mark>{item.label}</Mark> : item.label}
            </span>
            <span className={`type-h4 ${item.weight === 3 ? '' : 'font-normal'}`}>{item.level}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function ItemFacts({ item, affectsLabel }: { item: RankedItem; affectsLabel: string }) {
  return (
    <p className="type-body-sm text-[var(--muted-foreground)]">
      {listText([...item.tags, `${affectsLabel}: ${item.affects}`])}
    </p>
  );
}

export function Ranking({ slide, titleId, part }: InPart<RankingSlide>) {
  const [first, ...rest] = slide.items;
  return (
    <>
      <SlideHeading id={titleId} part={part} size="type-h2">
        {slide.title}
      </SlideHeading>
      {/* What is fixed first takes half the slide; the rest queue beside it. */}
      <ol className="flex-1 grid gap-x-[3cqi] @4xl/deck:grid-cols-[11fr_14fr] @4xl/deck:grid-rows-[repeat(3,auto)]">
        <li className="deck-mark flex flex-col gap-3 p-5 @4xl/deck:row-span-3 @4xl/deck:gap-[0.7cqi] @4xl/deck:p-[1.6cqi]">
          <p className="flex items-baseline justify-between">
            <span aria-hidden="true" className="type-display leading-none!">
              1
            </span>
            <span className="type-h3">{first.level}</span>
          </p>
          <h3 className="type-h2 @4xl/deck:mt-auto">{first.title}</h3>
          <p className="type-body">{first.why}</p>
          <ItemFacts item={first} affectsLabel={slide.affectsLabel} />
        </li>
        {rest.map((item, index) => (
          <li
            key={item.title}
            className="grid grid-cols-[1.75rem_1fr] content-start gap-y-2 border-t border-[var(--border-strong)] py-4 nth-2:border-t-0 @4xl/deck:grid-cols-[3cqi_1fr] @4xl/deck:gap-y-[0.4cqi] @4xl/deck:py-[0.55cqi] @4xl/deck:nth-2:border-t @4xl/deck:last:border-b"
          >
            <span aria-hidden="true" className="type-h2 leading-none! row-span-3">
              {index + 2}
            </span>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="type-h4">{item.title}</h3>
              <p className="type-h4 font-normal">{item.level}</p>
            </div>
            <p className="type-body-sm">{item.why}</p>
            <ItemFacts item={item} affectsLabel={slide.affectsLabel} />
          </li>
        ))}
      </ol>
      <p className="type-micro text-[var(--muted-foreground)]">{slide.note}</p>
    </>
  );
}

export function Rejected({ slide, titleId, part }: InPart<RejectedSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part} size="type-h2">
        {slide.title}
      </SlideHeading>
      <p className="my-auto type-display">
        <s className="decoration-[0.06em]">{slide.request}</s>
      </p>
      <div className="rule-t-strong grid gap-4 pt-[var(--deck-gap)] @4xl/deck:grid-cols-[4fr_8fr] @4xl/deck:gap-[var(--deck-gap)]">
        <p className="flex flex-col gap-1">
          <strong className="type-h2">
            <Mark>{slide.status}</Mark>
          </strong>
          <span className="type-body-sm text-[var(--muted-foreground)]">{listText(slide.tags)}</span>
        </p>
        <p className="type-lead">{slide.verdict}</p>
      </div>
    </>
  );
}

export function Reasons({ slide, titleId, part }: InPart<ReasonsSlide>) {
  return (
    <>
      <SlideHeading id={titleId} part={part}>
        {slide.title}
      </SlideHeading>
      <div className="flex-1 grid gap-[var(--deck-gap)] @2xl/deck:grid-cols-2 @4xl/deck:grid-cols-4 @4xl/deck:grid-rows-2 @4xl/deck:gap-y-[1.4cqi]">
        <ol className="contents">
          {slide.items.map((item) => (
            <li key={item.title} className="rule-t flex flex-col gap-1.5 pt-3 @4xl/deck:gap-[0.6cqi] @4xl/deck:pt-[1cqi]">
              <h3 className="type-h4">{item.title}</h3>
              <p className="type-body-sm">{item.text}</p>
            </li>
          ))}
        </ol>
        <div className="deck-mark flex flex-col gap-1.5 p-5 @4xl/deck:gap-[0.6cqi] @4xl/deck:p-[1.3cqi]">
          <h3 className="type-h4">{slide.condition.title}</h3>
          <p className="type-body-sm">{slide.condition.text}</p>
        </div>
      </div>
    </>
  );
}
