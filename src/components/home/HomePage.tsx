import React from 'react';
import Navigation from '@/components/Navigation';
import { getProject, projectPath, publishedProjects } from '@/content/portfolio';
import { localize } from '@/content/schema';
import { HOME_COPY, HOME_WORKS, type HomeLocaleCopy } from '@/data/homeCopy';
import PathMarker from '@/design-system/space/PathMarker';
import { isRtl, localizePath, type Locale } from '@/i18n';
import About from './About';
import Closing from './Closing';
import HomeWalk, { type WalkWords } from './HomeWalk';
import Skills from './Skills';
import Voices from './Voices';
import Writing from './Writing';

/** Everything the walk says, in one language: only this goes to the browser. */
function wordsOf(copy: HomeLocaleCopy, locale: string): WalkWords {
  return {
    name: copy.name,
    door: copy.door,
    work: copy.work,
    entries: HOME_WORKS.flatMap((slug) => {
      const project = getProject(slug);
      return project ? [{ slug, title: localize(project.title, locale), line: copy.work.entries[slug], href: localizePath(projectPath(project), locale) }] : [];
    }),
    action: copy.works.readCase,
    all: { label: copy.works.viewAll.replace('{{count}}', String(publishedProjects.length)), href: localizePath('/portfolio', locale) },
    path: {
      eyebrow: copy.careerHeading,
      title: copy.path.title,
      // The oldest first: that is the way here.
      marks: copy.career
        .map(({ role, company, period, points }) => ({ year: period.match(/\d{4}/)?.[0] ?? period, role, place: company, line: points[0] }))
        .reverse(),
    },
    stops: copy.stops,
  };
}

/**
 * Home is one way from a room to the water: through the red door, up to the work on the sky,
 * along the jetty past the years to where Ali stands, and up into the sky, where what he does,
 * what others say and what he writes come past one by one. It dissolves into the far shore; the
 * footer (root layout) stands in the same closing shot as the last question.
 *
 * Rendered on the server; the walk itself, the pictures and the play button run in the browser.
 */
export default function HomePage({ locale }: { locale: string }) {
  const copy = HOME_COPY[locale as Locale] ?? HOME_COPY.en;

  return (
    <>
      <Navigation />
      <main id="main-content" className="home">
        <HomeWalk words={wordsOf(copy, locale)} direction={isRtl(locale) ? -1 : 1}>
          <About copy={copy} />
          <Skills copy={copy} />
          <Voices locale={locale} />
          <Writing copy={copy} locale={locale} />
        </HomeWalk>
        <Closing copy={copy} locale={locale} />
      </main>
      <PathMarker label={copy.stops.label} />
    </>
  );
}
