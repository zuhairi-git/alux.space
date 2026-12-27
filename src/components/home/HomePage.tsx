import React from 'react';
import Navigation from '@/components/Navigation';
import { HOME_COPY } from '@/data/homeCopy';
import type { Locale } from '@/i18n';
import About from './About';
import Closing from './Closing';
import Intro from './Intro';
import Path from './Path';
import Skills from './Skills';
import Voices from './Voices';
import Work from './Work';
import Writing from './Writing';
import './home.css';

/**
 * Home: who Ali is and the idea of the world you are in, to play with, on the first screen.
 * Then plain sections, each laid out for what it holds, down to one question above the footer.
 * All of it is rendered on the server; only the idea and the play button need the browser.
 */
export default function HomePage({ locale }: { locale: string }) {
  const copy = HOME_COPY[locale as Locale] ?? HOME_COPY.en;

  return (
    <>
      <Navigation />
      <main id="main-content" className="home">
        <Intro copy={copy} locale={locale} />
        <Work copy={copy} locale={locale} />
        <Path copy={copy} />
        <About copy={copy} />
        <Skills copy={copy} />
        <Voices locale={locale} />
        <Writing copy={copy} locale={locale} />
        <Closing copy={copy} locale={locale} />
      </main>
    </>
  );
}
