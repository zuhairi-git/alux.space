import React from 'react';
import Link from 'next/link';
import ArrowLink from '@/components/ui/ArrowLink';
import { marked } from '@/utils/marked';
import { fitTitle } from '@/utils/title-size';
import FourWorlds from './overview/FourWorlds';
import { groups, pageHref } from './sections';
import { Terms } from './shared/Samples';
import WorldIdea from './shared/WorldIdea';

const [foundations, components, making] = groups;

const CLAIM = 'The graphic is the ==content.==';
// Measured two narrow letters longer: the highlighter takes some space around its word.
const CLAIM_SIZE = fitTitle(`${CLAIM}ii`);

const PARTS = [
  { name: 'A plain page', text: 'One calm colour with words on it. There are no boxes to put them in.' },
  { name: 'An idea', text: 'The graphic is something to read or to play with. Nothing is drawn behind words to fill the space.' },
  { name: 'A place for pictures', text: 'A picture shows the work. It stands beside or under the words, large and plain.' },
  { name: 'One accent', text: 'Every world has one accent colour. It marks the word, the link or the button that matters now.' },
];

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

/** The first page: what the site is about, the four worlds, and the way to everything else. */
export default function Overview() {
  return (
    <>
      <header className="guide-hero">
        <p className="type-kicker mb-4">The design system of alux.space</p>
        <h1 className="type-title" style={CLAIM_SIZE}>{marked(CLAIM, { animate: true })}</h1>
        <p className="type-lead measure-lead mt-6 text-pretty">
          This site has four worlds. Each one is an idea about how Ali works, drawn in code, and you can play with it.
          This is how it is made.
        </p>
        <p className="guide-hero__ways type-lead">
          <ArrowLink href="/design/worlds">The four worlds</ArrowLink>
          <ArrowLink href="#contents">All sections</ArrowLink>
        </p>
      </header>

      <section className="guide-part">
        <WorldIdea />
      </section>

      <section className="guide-part">
        <h2 className="type-h1">Four parts, always the same</h2>
        <Terms terms={PARTS} />
      </section>

      <section className="guide-part">
        <h2 className="type-h1">Four worlds, one site</h2>
        <FourWorlds />
      </section>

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
          <Names {...making} />
        </div>
      </section>
    </>
  );
}
