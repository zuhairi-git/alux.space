'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/Icon';
import CopyName from '../../shared/CopyName';
import { Note, Part, Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const ROWS = [
  { title: 'One decision', fact: 'A row says one thing', text: 'The title is large, the fact beside it is quiet, and the text opens under them.' },
  { title: 'One line', fact: 'Between two rows', text: 'The thin line belongs to the row below it, so a list that ends needs no line of its own.' },
  { title: 'One open row', fact: 'At a time', text: 'Opening a row closes the one that was open, so the highlighter marks one place.' },
];

function Rows() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="ruled-list">
      {ROWS.map((row, index) => (
        <li key={row.title}>
          <button
            type="button"
            aria-expanded={open === index}
            onClick={() => setOpen(open === index ? -1 : index)}
            className="mark-fill flex w-full cursor-pointer items-center gap-6 px-4 py-4 text-start"
          >
            <span className="min-w-0 flex-1 sm:grid sm:grid-cols-[3fr_2fr] sm:items-baseline sm:gap-6">
              <span className="type-h2 block">
                <span className={open === index ? '' : 'mark-sweep'}>{row.title}</span>
              </span>
              <span className="type-body-sm block text-quiet">{row.fact}</span>
            </span>
            <Icon name={open === index ? 'horizontal_rule' : 'add'} size="lg" />
          </button>
          {open === index && <p className="type-reading measure-reading px-4 pt-4 pb-8">{row.text}</p>}
        </li>
      ))}
    </ul>
  );
}

const FACTS = [
  ['Role', 'What I was responsible for'],
  ['Team', 'Who I did it with'],
  ['Time', 'From when to when'],
];

export default function RulesSection() {
  return (
    <>
      <Samples>
        <Sample name={<CopyName name="rule-t" />} note="A thin line above. It separates two things of the same kind.">
          <p className="rule-t type-body pt-3">1 pixel, in ink</p>
        </Sample>
        <Sample name={<CopyName name="rule-t-strong" />} note="A thick line above. Something new starts here.">
          <p className="rule-t-strong type-body pt-3">3 pixels, in ink</p>
        </Sample>
        <Sample name={<CopyName name="rule-b" />} note="The same lines below, for the head of a table and for a bar at the top. The thick one is rule-b-strong.">
          <p className="rule-b type-body pb-3">1 pixel, below</p>
        </Sample>
        <Sample name={<CopyName name="ruled-list" />} note="On a list: a thick line above the first row and a thin one between the others.">
          <ul className="ruled-list type-body">
            {FACTS.map(([term, text]) => (
              <li key={term} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-6 py-3">
                <span className="font-semibold">{term}</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </Sample>
        <Sample name="Rows that open" note="How the case studies are listed, and how the longer lists of facts open.">
          <Rows />
        </Sample>
        <Sample name="Columns" note="Where things are compared, they stand side by side, each under its own thick line.">
          <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
            {FACTS.map(([term, text]) => (
              <li key={term} className="rule-t-strong pt-3">
                <h3 className="type-h4">{term}</h3>
                <p className="type-body mt-1">{text}</p>
              </li>
            ))}
          </ul>
        </Sample>
      </Samples>

      <Part title="Margins">
        <Note className="mb-10">
          <p>
            Text keeps the page margin. Lines, pictures and filled rows may run to the edge of the page: put them inside{' '}
            <code>-mx-page</code> and give the text in them <code>px-page</code>.
          </p>
          <p>
            There are no cards, panels, tiles or pills. If a group needs to be held together, give it a thick line above,
            a heading and space below.
          </p>
        </Note>
        <Usage
          code={`<section className="px-page pt-section">
  <h2 className="type-h2">Selected work</h2>
  <ul className="ruled-list -mx-page">
    <li className="px-page">…</li>
  </ul>
</section>`}
        />
      </Part>
    </>
  );
}
