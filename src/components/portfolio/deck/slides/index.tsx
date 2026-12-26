import React from 'react';
import type { DeckContent, DeckSlide } from '@/content/portfolio/healthcare-prioritization/deck/types';
import { Agenda, Closing, Statement, Title } from './opening';
import { Criteria, Ranking, Reasons, Rejected } from './backlog';
import { Actions, Sides, Steps } from './conflict';
import { Meetings, Principles } from './learning';
import { SlideFrame } from './SlideFrame';

/** Draws every slide of the deck, in order. */
export default function Slides({ deck, action }: { deck: DeckContent; action?: React.ReactNode }) {
  const total = deck.slides.length;
  const agenda = deck.slides.find((slide) => slide.kind === 'agenda');
  const partOf = (slide: DeckSlide) =>
    slide.part === undefined ? undefined : agenda?.items[slide.part]?.title;
  const numberOf = (key: string) => deck.slides.findIndex((slide) => slide.key === key) + 1;

  const draw = (slide: DeckSlide, number: number, titleId: string) => {
    const shared = { number, titleId, part: partOf(slide) };
    switch (slide.kind) {
      case 'title':
        return <Title slide={slide} {...shared} />;
      case 'agenda':
        return <Agenda slide={slide} {...shared} numberOf={numberOf} />;
      case 'criteria':
        return <Criteria slide={slide} {...shared} />;
      case 'ranking':
        return <Ranking slide={slide} {...shared} />;
      case 'rejected':
        return <Rejected slide={slide} {...shared} />;
      case 'reasons':
        return <Reasons slide={slide} {...shared} />;
      case 'sides':
        return <Sides slide={slide} {...shared} />;
      case 'statement':
        return <Statement slide={slide} {...shared} />;
      case 'steps':
        return <Steps slide={slide} {...shared} />;
      case 'actions':
        return <Actions slide={slide} {...shared} />;
      case 'meetings':
        return <Meetings slide={slide} {...shared} />;
      case 'principles':
        return <Principles slide={slide} {...shared} />;
      case 'closing':
        return (
          <Closing slide={slide} {...shared}>
            {action}
          </Closing>
        );
    }
  };

  return deck.slides.map((slide, index) => {
    const number = index + 1;
    const titleId = `slide-${number}-title`;
    return (
      <SlideFrame
        key={slide.key}
        number={number}
        total={total}
        name={deck.name}
        titleId={titleId}
        tone={slide.kind === 'statement' || slide.kind === 'closing' ? 'accent' : 'plain'}
      >
        {draw(slide, number, titleId)}
      </SlideFrame>
    );
  });
}
