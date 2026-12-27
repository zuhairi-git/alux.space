import React, { type CSSProperties } from 'react';
import TrackedLink from '@/components/TrackedLink';
import { getButtonClassName } from '@/components/ui/button-classes';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import Idea from '@/ideas/Idea';
import { ideaWords } from '@/ideas/words';
import { isRtl } from '@/i18n';
import { marked, stripMarks } from '@/utils/marked';

/** The first screen: the promise across the top, and under it the idea to play with. */
export default function Intro({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const { name, intro } = copy;
  const lines = intro.headline.split('\n');
  // The headline fills the width of the page in every language, so its size depends on its length.
  const letters = stripMarks(lines.join(' ')).length;
  return (
    <section className="home-intro" aria-labelledby="home-headline">
      <p className="home-who">
        {name} <span aria-hidden="true">/</span> {intro.place}
      </p>
      <h1 id="home-headline" className="home-headline" style={{ '--letters': letters } as CSSProperties}>
        {lines.map((line, index) => (
          <span key={line}>
            {marked(line)}
            {index < lines.length - 1 && ' '}
          </span>
        ))}
      </h1>
      <div className="home-offer">
        <p>{intro.body}</p>
        <TrackedLink href="#work" event={['cta_view_work', 'home']} className={getButtonClassName({ size: 'lg' })}>
          {intro.action}
        </TrackedLink>
      </div>
      <Idea words={ideaWords(locale)} direction={isRtl(locale) ? -1 : 1} />
    </section>
  );
}
