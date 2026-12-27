import React from 'react';
import TrackedLink from '@/components/TrackedLink';
import ArrowLink from '@/components/ui/ArrowLink';
import { getProject, projectPath, publishedProjects } from '@/content/portfolio';
import { localize } from '@/content/schema';
import { HOME_WORKS, type HomeLocaleCopy } from '@/data/homeCopy';
import { localizePath, type Locale } from '@/i18n';

/** Four works, one to a line, across the whole page. */
export default function Work({ copy, locale }: { copy: HomeLocaleCopy; locale: string }) {
  const { work, works } = copy;
  return (
    <section id="work" aria-labelledby="work-title" className="home-section home-work">
      <div className="home-work-head">
        <h2 id="work-title" className="home-title">
          <span className="sr-only">{work.eyebrow}: </span>
          {work.title}
        </h2>
        <p className="home-lead">{work.line}</p>
      </div>
      <ol className="home-index">
        {HOME_WORKS.map((slug) => {
          const project = getProject(slug);
          return (
            project && (
              <li key={slug}>
                <TrackedLink href={localizePath(projectPath(project), locale)} event={['portfolio_click', 'home', slug]} className="home-index-line">
                  <h3 lang={project.title[locale as Locale] ? undefined : 'en'}>{localize(project.title, locale)}</h3>
                  <p>{work.entries[slug]}</p>
                  <span className="sr-only">{works.readCase}</span>
                  <svg className="home-index-arrow" viewBox="0 0 45 22" aria-hidden="true">
                    <path d="M0 11h43.5M34 1.5l9.5 9.5L34 20.5" />
                  </svg>
                </TrackedLink>
              </li>
            )
          );
        })}
      </ol>
      <ArrowLink href={localizePath('/portfolio', locale)}>{works.viewAll.replace('{{count}}', String(publishedProjects.length))}</ArrowLink>
    </section>
  );
}
