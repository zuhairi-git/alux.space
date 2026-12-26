import React from 'react';
import Link from 'next/link';
import ArrowLink from '@/components/ui/ArrowLink';
import { marked } from '@/utils/marked';
import FiveDoors from './overview/FiveDoors';
import FollowTheLight from './overview/FollowTheLight';
import { groups, pageHref } from './sections';
import WayOut from './shared/WayOut';
import WideView from './shared/WideView';

const [foundations, components, reference, making] = groups;

function Names({ title, entries }: (typeof groups)[number]) {
  return (
    <section>
      <h3 className="type-h4 mb-3">{title}</h3>
      <ul className="guide-contents-names">
        {entries.map((entry) => (
          <li key={entry.id}>
            <Link href={pageHref(entry)} className="type-body">
              <span className="mark-sweep">{entry.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The first page: the idea, the five worlds, and the way to everything else. */
export default function Overview() {
  return (
    <>
      <header className="guide-hero">
        <div>
          <p className="type-kicker mb-4">The design system of alux.space</p>
          <h1 className="type-title">{marked('Follow the ==light.==', { animate: true })}</h1>
          <p className="type-lead measure-lead mt-6 text-pretty">
            Every page of this site is a room in the same house: a wall in soft light, words standing on it, and one
            opening to the world outside. This is how it is made.
          </p>
          <p className="guide-hero__ways type-lead">
            <ArrowLink href="/design/worlds">The five worlds</ArrowLink>
            <ArrowLink href="#contents">All sections</ArrowLink>
          </p>
        </div>
        <WayOut />
      </header>

      <section className="guide-part">
        <h2 className="type-h1">Four parts, always the same</h2>
        <FollowTheLight />
      </section>

      <section className="guide-part guide-doors">
        <h2 className="type-h1">Five worlds, one house</h2>
        <FiveDoors />
      </section>

      <WideView />

      <section id="contents" className="guide-part">
        <h2 className="type-h1">What you find here</h2>
        <ul className="guide-contents-foundations">
          {foundations.entries.map((entry) => (
            <li key={entry.id}>
              <Link href={pageHref(entry)}>
                <span className="type-h3">
                  <span className="mark-sweep">{entry.label}</span>
                </span>
                <p className="type-body">{entry.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="guide-contents-rest mt-16">
          <Names {...components} />
          <div className="space-y-12">
            <Names {...reference} />
            <Names {...making} />
          </div>
        </div>
      </section>
    </>
  );
}
