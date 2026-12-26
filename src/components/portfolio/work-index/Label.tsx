import React from 'react';
import TrackedLink from '@/components/TrackedLink';
import type { WorksCopy } from '@/data/homeCopy';
import { prototypeHref } from '@/content/portfolio';
import type { CaseStudy, Project } from '@/content/schema';

/** What the label below a picture has to say when it is opened. */
export default function Label({
  project,
  href,
  title,
  summary,
  untranslated,
  facts,
  store,
  locale,
  copy,
}: {
  project: Project;
  href: string;
  title: string;
  summary: string;
  /** The project's words are in English, on a page in another language. */
  untranslated: boolean;
  facts: string;
  store?: NonNullable<CaseStudy['actions']['store']>;
  locale: string;
  copy: WorksCopy;
}) {
  return (
    <div className="work-more">
      <p {...(untranslated ? { lang: 'en', dir: 'ltr' } : {})}>{summary}</p>
      <p className="work-facts">{facts}</p>
      <ul>
        <li>
          <TrackedLink href={href} event={['portfolio_card_click', 'portfolio', title]} className="link">
            {copy.readCase}
            <span className="sr-only">: {title}</span>
          </TrackedLink>
        </li>
        {project.prototypes?.map((prototype) => (
          <li key={prototype.id}>
            <TrackedLink href={prototypeHref(prototype, locale)} event={['prototype_open', 'portfolio', prototype.id]} className="link">
              {copy.prototypes[prototype.platform]}
            </TrackedLink>
          </li>
        ))}
        {store && (
          <li>
            <TrackedLink href={store.href} event={['store_click', 'portfolio', title]} className="link">
              Google Play
              <span className="sr-only">: {title}</span>
            </TrackedLink>
          </li>
        )}
      </ul>
    </div>
  );
}
