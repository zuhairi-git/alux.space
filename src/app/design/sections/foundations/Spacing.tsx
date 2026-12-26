import React from 'react';
import CopyName from '../../shared/CopyName';
import { Note, Part } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const STEPS = [
  ['--space-1', '4px'],
  ['--space-2', '8px'],
  ['--space-3', '12px'],
  ['--space-4', '16px'],
  ['--space-5', '20px'],
  ['--space-6', '24px'],
  ['--space-8', '32px'],
  ['--space-10', '40px'],
  ['--space-12', '48px'],
  ['--space-16', '64px'],
  ['--space-20', '80px'],
  ['--space-24', '96px'],
];

const PAGE_SPACES = [
  { token: '--page-gutter', value: '20px on a phone to 40px on a wide screen', use: 'The margin at both sides of the page. Utilities: px-page and -mx-page.' },
  { token: '--section-gap', value: '64px to 104px', use: 'The space above a section. Utility: pt-section.' },
  { token: '--header-height', value: '56px, 64px from 1024 pixels up', use: 'The bar at the top. It takes its own space, so a page adds nothing for it.' },
];

const SHAPE = [
  { token: '--rule-width', value: '1px', use: 'Between rows.' },
  { token: '--rule-width-strong', value: '3px', use: 'Above a group.' },
  { token: '--outline-width', value: '2px', use: 'Outlined buttons, fields and sliders.' },
  { token: '--btn-height-sm', value: '44px', use: 'The smallest button. The others are 48 and 56 pixels high.' },
  { token: '--radius-md', value: '0', use: 'Every --radius token is 0: corners are square.' },
  { token: '--shadow-md', value: 'none', use: 'Every --shadow token is empty: nothing floats.' },
];

function Tokens({ tokens }: { tokens: { token: string; value: string; use: string }[] }) {
  return (
    <ul className="ruled-list">
      {tokens.map(({ token, value, use }) => (
        <li key={token} className="type-body grid items-baseline gap-x-8 py-2 md:grid-cols-[14rem_minmax(0,2fr)_minmax(0,3fr)]">
          <CopyName name={token} />
          <span className="font-semibold">{value}</span>
          <span className="max-md:pb-2">{use}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SpacingSection() {
  return (
    <>
      <h2 className="type-h2 mb-6">Steps</h2>
      <ul className="ruled-list">
        {STEPS.map(([token, value]) => (
          <li key={token} className="grid grid-cols-[7.5rem_3.5rem_minmax(0,1fr)] items-center gap-x-4 py-1">
            <CopyName name={token} />
            <span className="type-body nums-tabular">{value}</span>
            <span aria-hidden="true" className="h-5 bg-foreground" style={{ inlineSize: `var(${token})` }} />
          </li>
        ))}
      </ul>

      <Part title="The page">
        <Tokens tokens={PAGE_SPACES} />
      </Part>

      <Part title="Lines and shape">
        <Tokens tokens={SHAPE} />
        <Note className="my-10">
          <p>
            The radius and shadow tokens stay because the other worlds, and the app prototypes shown inside the case
            studies, give them values of their own. A component that uses the tokens is square here and round there. A
            component with its own numbers, such as <code>rounded-[12px]</code>, is wrong in both.
          </p>
        </Note>
        <Usage code={`<div className="rounded-lg shadow-md">…</div>   // square and flat in this look
<div className="px-page pt-section">…</div>    // the page margin, and the space above a section`} />
      </Part>
    </>
  );
}
