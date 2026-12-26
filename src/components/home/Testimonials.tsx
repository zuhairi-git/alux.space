import React from 'react';
import { TESTIMONIALS } from '@/data/testimonials';
import type { Locale } from '@/i18n';
import { marked } from '@/utils/marked';
import { getTranslation } from '@/utils/translations';

/** What people who worked with Ali wrote, set large, with what they stress marked. */
export default function Testimonials({ locale }: { locale: string }) {
  const translated = TESTIMONIALS[locale as Locale];
  const quotes = translated ?? TESTIMONIALS.en;

  return (
    <section id="testimonials" className="pt-section">
      <h2 className="px-page pb-6 type-h2">{getTranslation(locale, 'home.testimonials.title')}</h2>
      <ul className="ruled-list rule-b" {...(translated ? {} : { lang: 'en', dir: 'ltr' })}>
        {quotes.map((quote) => (
          <li key={quote.name}>
            <figure className="grid gap-x-6 gap-y-5 px-page pt-5 pb-9 lg:grid-cols-[minmax(0,77fr)_minmax(0,23fr)]">
              <blockquote className="home-quote">
                <p>{marked(quote.text)}</p>
              </blockquote>
              <figcaption className="type-body-sm lg:pt-1.5">
                <span className="block type-body font-semibold">{quote.name}</span>
                {quote.position.split(' | ').map((part) => (
                  <span key={part} className="block">
                    {part}
                  </span>
                ))}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
