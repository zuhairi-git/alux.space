import React from 'react';
import { TESTIMONIALS } from '@/data/testimonials';
import type { Locale } from '@/i18n';
import { marked } from '@/utils/marked';
import { getTranslation } from '@/utils/translations';
import Passing from './Passing';

/** What a quote stresses, as its writer put it. */
const heart = (text: string) => text.match(/==(.+?)==/)?.[1];

/** Stop 6. Two people who worked with Ali, one after the other: the heart of what they wrote on the sky, and all of it below. */
export default function Voices({ locale }: { locale: string }) {
  const translated = TESTIMONIALS[locale as Locale];
  const title = getTranslation(locale, 'home.testimonials.title');
  return (
    <Passing
      name="voices"
      marker={title}
      heading={<h2 className="home-eyebrow">{title}</h2>}
      lang={translated ? undefined : 'en'}
      items={(translated ?? TESTIMONIALS.en).map(({ text, name, position }) => (
        <figure key={name}>
          <blockquote>
            {/* It is read out below, where it belongs. */}
            <p className="home-heart" aria-hidden="true">
              {heart(text)}
            </p>
            <p className="home-quote">{marked(text)}</p>
          </blockquote>
          <figcaption>
            <span className="home-voice">{name}</span>
            <span>{position.split(' | ').join(', ')}</span>
          </figcaption>
        </figure>
      ))}
    />
  );
}
