import React from 'react';
import Navigation from '@/components/Navigation';
import { HOME_COPY } from '@/data/homeCopy';
import type { Locale } from '@/i18n';
import HomeHero from './HomeHero';
import FlagshipStage from './FlagshipStage';
import SelectedStudies from './SelectedStudies';
import CareerLedger from './CareerLedger';
import Writing from './Writing';
import Closing from './Closing';

/**
 * Home. Rendered on the server: only the navigation, the portrait, the
 * flagship tabs, search and the audio button run in the browser.
 */
export default function HomePage({ locale }: { locale: string }) {
  const copy = HOME_COPY[locale as Locale] ?? HOME_COPY.en;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="main-content" className="pt-10 lg:pt-32 pb-20">
        <HomeHero copy={copy} locale={locale} />
        <FlagshipStage copy={copy} locale={locale} />
        <SelectedStudies copy={copy} locale={locale} />
        <CareerLedger copy={copy} />
        <Writing copy={copy} locale={locale} />
        <Closing copy={copy} locale={locale} />
      </main>
    </div>
  );
}
