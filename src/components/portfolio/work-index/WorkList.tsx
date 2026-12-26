'use client';

import React, { useState } from 'react';
import TrackedLink from '@/components/TrackedLink';
import Found from './Found';
import type { Stretch } from './Gallery';

/** The names of all works, to run down quickly. On a wide screen the picture of the one you are at hangs beside them. */
export default function WorkList({ stretches, query }: { stretches: Stretch[]; query: string }) {
  const [at, setAt] = useState<string | null>(null);
  const all = stretches.flatMap(({ works }) => works);
  const shown = all.find(({ slug }) => slug === at) ?? all[0];

  return (
    <div className="work-list">
      <div>
        {stretches.map((stretch) => (
          <section key={stretch.id} aria-labelledby={`list-${stretch.id}`}>
            <h2 id={`list-${stretch.id}`} className={stretch.quiet ? 'sr-only' : ''}>
              {stretch.title}
            </h2>
            <ul>
              {stretch.works.map((work) => {
                const lang = work.untranslated ? 'en' : undefined;
                return (
                  <li key={work.slug}>
                    <TrackedLink
                      href={work.href}
                      event={['portfolio_card_click', 'portfolio', work.title]}
                      onPointerEnter={() => setAt(work.slug)}
                      onFocus={() => setAt(work.slug)}
                      data-shown={work === shown || undefined}
                    >
                      <span className="work-list-name" lang={lang}>
                        <Found text={work.title} query={query} />
                      </span>
                      <span lang={lang}>
                        <Found text={work.kind} query={query} />
                      </span>
                      <span>{work.year}</span>
                    </TrackedLink>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <div className="work-list-view" aria-hidden="true">
        <div key={shown.slug} data-shape={shown.shape}>
          <div className="work-piece">{shown.picture}</div>
          <p>{shown.line}</p>
        </div>
      </div>
    </div>
  );
}
