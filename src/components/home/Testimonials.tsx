import React from 'react';
import { TESTIMONIALS } from '@/data/testimonials';
import type { Locale } from '@/i18n';
import { marked } from '@/utils/marked';
import { getTranslation } from '@/utils/translations';

/** What people who worked with Ali wrote, set large on the wall. */
export default function Testimonials({ locale }: { locale: string }) {
  const translated = TESTIMONIALS[locale as Locale];
  const quotes = translated ?? TESTIMONIALS.en;

  return (
    <div className="home-chapter home-voices">
      <h3 className="home-heading">{getTranslation(locale, 'home.testimonials.title')}</h3>
      <ul {...(translated ? {} : { lang: 'en', dir: 'ltr' })}>
        {quotes.map((quote) => (
          <li key={quote.name}>
            <figure>
              <blockquote>
                <p>{marked(quote.text)}</p>
              </blockquote>
              <figcaption>
                <span className="home-voice">{quote.name}</span>
                <span>{quote.position.split(' | ').join(', ')}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
