import React from 'react';
import ArrowLink from '@/components/ui/ArrowLink';
import { LOCALE_CONFIG, i18n, type Locale } from '@/i18n';
import { Shelf, Note, Part, Terms } from '../../shared/Samples';

const PAIRS = [
  ['See the work', 'Discover our award-winning portfolio'],
  ['The message was not sent. Check the connection and send it again.', 'Oops! Something went wrong.'],
  ['Six months, four people', 'A fast-paced cross-functional engagement'],
  ['Choose your world', 'Theme selector'],
];

export default function WritingSection() {
  return (
    <>
      <Shelf>
        <ul className="guide-pairs">
          {PAIRS.map(([write, not]) => (
            <li key={write}>
              <p className="type-h2">{write}</p>
              <p className="type-body text-quiet">
                <span className="sr-only">Not: </span>
                <s>{not}</s>
              </p>
            </li>
          ))}
        </ul>
      </Shelf>

      <Part title="How the site speaks">
        <Terms
          terms={[
            { name: 'Say what it is', text: 'Name the thing, then what it does for the reader. If a sentence would fit any other site, take it out.' },
            { name: 'Short sentences', text: 'One thought each. Read it aloud: if you run out of breath, there are two sentences in it.' },
            { name: 'Only what is true', text: 'No figure without a source, no result that was not measured, no praise of ourselves.' },
            { name: 'Buttons are verbs', text: 'A button says what happens when you press it. A link says where it goes.' },
            { name: 'Capitals at the start only', text: 'Titles are written like sentences. Capitals throughout are hard to read and do not exist in Arabic.' },
            { name: 'Errors help', text: 'Say what happened and what to do next. Never blame the reader, and never joke about it.' },
          ]}
        />
      </Part>

      <Part title="Eight languages">
        <ul className="guide-languages">
          {(i18n.locales as Locale[]).map((locale) => {
            const { label, htmlLang, dir } = LOCALE_CONFIG[locale];
            return (
              <li key={locale} lang={htmlLang} dir={dir} className="type-h1">
                {label}
              </li>
            );
          })}
        </ul>
        <Note className="mt-10">
          <p>
            Every word a visitor can read comes from the language files in <code>src/locales</code> and <code>src/content</code>,
            and a check fails when one is missing. A translation may say it in another order or in two sentences. It has to
            sound as if it was written in that language.
          </p>
          <p>
            Arabic and Persian read from right to left, so the whole page is mirrored: the layout, the scenes and the arrows.
            Numbers, code and names in Latin letters keep their direction.
          </p>
          <p>These pages are the exception. They are a reference for people who work on the site, and are in English only.</p>
        </Note>
        <p className="type-lead mt-8">
          <ArrowLink href="/design/typography">See them set in type</ArrowLink>
        </p>
      </Part>
    </>
  );
}
