import React from 'react';
import Icon from '@/components/ui/Icon';
import TrackedLink from '@/components/TrackedLink';
import { getButtonClassName } from '@/components/ui/button-classes';
import type { HomeLocaleCopy } from '@/data/homeCopy';
import { LINKEDIN_URL } from '@/data/links';
import { TESTIMONIALS } from '@/data/testimonials';
import type { Locale } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import SectionHead from './SectionHead';

/** Splits a quote at its stressed phrases. */
function stress(text: string, phrases: string[]): React.ReactNode[] {
  const pattern = phrases.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  if (!pattern) return [text];
  return text
    .split(new RegExp(`(${pattern})`, 'g'))
    .map((part, index) =>
      phrases.includes(part) ? (
        <strong key={index} className="font-semibold text-[var(--foreground)]">
          {part}
        </strong>
      ) : (
        part
      )
    );
}

/** What colleagues say, then the way to get in touch. */
export default function Closing({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const quotes = TESTIMONIALS[locale as Locale] ?? TESTIMONIALS.en;

  return (
    <section id="testimonials" className="container mx-auto px-4 max-w-6xl pt-4 pb-8 space-y-16">
      <div>
        <SectionHead
          kicker={copy.endorsementsKicker}
          title={getTranslation(locale, 'home.testimonials.title')}
        />
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {quotes.map((quote) => (
            <li key={quote.name}>
              <figure className="h-full surface-panel rounded-3xl max-sm:rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
                <blockquote className="type-body text-[var(--muted-foreground)] measure-reading">
                  <p>{stress(quote.text, quote.highlights)}</p>
                </blockquote>
                <figcaption className="pt-4 border-t border-[var(--border-subtle)]">
                  <p className="type-body-sm font-semibold">{quote.name}</p>
                  <p className="type-micro text-[var(--muted-foreground)] mt-0.5">{quote.position}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="surface-panel rounded-3xl max-sm:rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-[var(--border-strong)]">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="type-h3">{copy.contactTitle}</h2>
          <p className="type-body text-[var(--muted-foreground)] measure-reading">{copy.contactBody}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <TrackedLink
            href={LINKEDIN_URL}
            event={['cta_linkedin_click', 'home', locale]}
            className={getButtonClassName({ size: 'lg', className: 'gap-2 rounded-xl' })}
          >
            <span>{copy.contactLinkedin}</span>
            <Icon name="open_in_new" size="xs" />
          </TrackedLink>
          <TrackedLink
            href="/design"
            event={['cta_design_system', 'home', locale]}
            className={getButtonClassName({ variant: 'secondary', size: 'lg', className: 'gap-2 rounded-xl' })}
          >
            <Icon name="palette" size="sm" />
            <span>{copy.contactDesignSystem}</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
