import React from 'react';
import Navigation from '@/components/Navigation';
import WorkIndex from '@/components/portfolio/work-index/WorkIndex';
import { HOME_COPY } from '@/data/homeCopy';
import type { Locale } from '@/i18n';
import { marked } from '@/utils/marked';
import { getTranslation } from '@/utils/translations';
import Career from './Career';
import Closing from './Closing';
import Portrait from './Portrait';
import Skills from './Skills';
import Testimonials from './Testimonials';
import Writing from './Writing';

/**
 * Home: who Ali is in one sentence, then every work, then the person behind
 * them. Rendered on the server; only the navigation, the index's filters, the
 * portrait's languages and the audio button run in the browser.
 */
export default function HomePage({ locale }: { locale: string }) {
  const copy = HOME_COPY[locale as Locale] ?? HOME_COPY.en;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="main-content">
        <h1 className="home-statement px-page type-statement">
          <span className="font-semibold">{copy.name}</span> {marked(copy.statement, { animate: true })}
        </h1>

        <section id="flagship-ecosystems" aria-label={getTranslation(locale, 'portfolioPage.title')}>
          <WorkIndex locale={locale} />
        </section>

        <Career copy={copy} />
        <Portrait copy={copy} locale={locale} />
        <Skills copy={copy} locale={locale} />
        <Writing copy={copy} locale={locale} />
        <Testimonials locale={locale} />
        <Closing copy={copy} locale={locale} />
      </main>
    </div>
  );
}
