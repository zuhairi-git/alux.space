import React from 'react';
import { marked } from '@/utils/marked';
import { Part, Sample, Samples } from '../../shared/Samples';

const LOOK = [
  { name: 'One colour', rule: 'The highlighter marks what matters, ==once in a group==. Everything else is ink, paper, quiet text or the fill.' },
  { name: 'Rules, not boxes', rule: 'Things are separated by lines and space. No cards, panels, tiles or pills, and no box inside a box.' },
  { name: 'Square and flat', rule: 'No rounded corners, shadows, gradients, blur or glow. The phone and browser frames of the prototypes are the exception: they show products.' },
  { name: 'Two weights', rule: '400 and 600, in roles from the type scale. Nothing under 14 pixels, no capitals for decoration, no numbers in front of headings.' },
  { name: 'Links look like links', rule: 'Ink, 600, underlined. A large title that is a link gets the highlighter under the pointer instead of the line.' },
  { name: 'Status in words', rule: 'Passed, failed, at risk. Red only for an error that would be missed otherwise.' },
  { name: 'Large enough to hit', rule: 'Buttons, tabs and menu entries are at least 44 pixels high.' },
];

const CONTEXTS = [
  ['Classes', 'bg-background, text-quiet, bg-fill', 'bg-white, a hex value in brackets'],
  // eslint-disable-next-line design-system/no-arbitrary-type -- the example of what not to write
  ['Type', 'type-body, <Heading level={2}>', 'text-[17px], font-black, uppercase'],
  ['Inline styles', 'var(--space-4)', '16px'],
  // eslint-disable-next-line design-system/no-physical-css -- the example of what not to write
  ['Sides', 'ms-4, pe-6, start-0, text-start', 'ml-4, pr-6, left-0, text-left'],
  ['Framer Motion', 'transition.enter', 'duration: 0.5'],
];

const FILES = [
  { name: 'tokens.css', rule: 'Every value: colours, type, spaces, lines, motion.' },
  { name: 'typography.css', rule: 'The type roles, rules, links and the highlighter as classes.' },
  { name: 'tokens.ts', rule: 'The motion values again, as numbers for Framer Motion. Nothing else.' },
  { name: 'worlds/', rule: 'original.css is this look. base.css gives the other worlds their radii, shadows and type, and each has a file of its own.' },
  { name: 'components.ts', rule: 'The reference shown under Component reference.' },
];

const NAMES = [
  { name: 'Components', rule: 'PascalCase: ChapterDivider.tsx' },
  { name: 'Hooks and functions', rule: 'camelCase: useTranslations.ts' },
  { name: 'Addresses', rule: 'kebab-case: case-study-kit' },
  { name: 'Tokens', rule: '--what-which-size: --type-body-size, --space-4' },
];

function Rules({ rules }: { rules: { name: string; rule: string }[] }) {
  return (
    <Samples>
      {rules.map(({ name, rule }) => (
        <Sample key={name} name={name}>
          <p className="type-body measure-reading">{marked(rule)}</p>
        </Sample>
      ))}
    </Samples>
  );
}

export default function ConventionsSection() {
  return (
    <>
      <h2 className="type-h2 mb-6">The look</h2>
      <Rules rules={LOOK} />

      <Part title="Values in code">
        <div dir="ltr" className="overflow-x-auto">
          <table className="type-body w-full min-w-[36rem] text-start">
            <thead>
              <tr className="rule-b-strong">
                <th className="py-3 pe-6 text-start font-semibold">Where</th>
                <th className="py-3 pe-6 text-start font-semibold">Write</th>
                <th className="py-3 text-start font-semibold">Not</th>
              </tr>
            </thead>
            <tbody className="align-baseline">
              {CONTEXTS.map(([where, write, not]) => (
                <tr key={where} className="[&:not(:last-child)]:rule-b">
                  <td className="py-3 pe-6">{where}</td>
                  <td className="type-ui-data py-3 pe-6">{write}</td>
                  <td className="type-ui-data py-3 text-quiet line-through">{not}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Part>

      <Part title="Files in src/design-system">
        <Rules rules={FILES} />
      </Part>

      <Part title="Names">
        <Rules rules={NAMES} />
      </Part>
    </>
  );
}
