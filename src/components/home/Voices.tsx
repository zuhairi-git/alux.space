import React from 'react';
import { TESTIMONIALS } from '@/data/testimonials';
import type { Locale } from '@/i18n';
import { marked } from '@/utils/marked';
import { getTranslation } from '@/utils/translations';

/** What a quote stresses, as its writer put it. */
const heart = (text: string) => text.match(/==(.+?)==/)?.[1];

/** Two people who worked with Ali: the heart of what they wrote, large, and all of it beside their name. */
export default function Voices({ locale }: { locale: string }) {
  const translated = TESTIMONIALS[locale as Locale];
  return (
    <section id="voices" aria-labelledby="voices-title" className="home-section home-voices">
      <h2 id="voices-title" className="home-role">
        {getTranslation(locale, 'home.testimonials.title')}
      </h2>
      <div {...(translated ? {} : { lang: 'en', dir: 'ltr' })}>
        {(translated ?? TESTIMONIALS.en).map(({ text, name, position }) => (
          <figure key={name} className="home-voice">
            <blockquote>
              {/* It is read out below, where it belongs. */}
              <p className="home-heart" aria-hidden="true">
                {heart(text)}
              </p>
              <p className="home-quote">{marked(text)}</p>
            </blockquote>
            <figcaption className="home-quiet">
              <span>{name}</span>
              {position.split(' | ').join(locale === 'ar' ? '، ' : ', ')}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
