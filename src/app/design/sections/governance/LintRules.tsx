import React from 'react';
import { Note, Part, Terms } from '../../shared/Samples';

const RULES: { name: string; title: string; finds: string; instead: string; exceptions: string }[] = [
  {
    name: 'no-hardcoded-colors',
    title: 'Colours',
    finds: 'A colour written as a hex value in a component.',
    instead: 'A class such as text-quiet, or var(--token).',
    exceptions: 'The app prototypes, which have palettes of their own.',
  },
  {
    name: 'no-raw-html-elements',
    title: 'Controls',
    finds: 'A button, input or select written by hand.',
    instead: 'Button, Input or Select from src/components/ui. A link that looks like a button uses getButtonClassName().',
    exceptions: 'The components in src/components/ui, the app prototypes and these design pages.',
  },
  {
    name: 'no-arbitrary-type',
    title: 'Type',
    finds: 'Type set by hand: a size in brackets, a weight above bold, or the name of a typeface.',
    instead: 'A type role, or Text, Heading or Prose.',
    exceptions: 'The studio around the app prototypes. The apps use the type scales of iOS and Android.',
  },
  {
    name: 'no-physical-css',
    title: 'Sides',
    // eslint-disable-next-line design-system/no-physical-css -- the classes the rule finds
    finds: 'A class that names a side: ml-4, left-0, text-right. On Arabic and Persian pages it would stay on the wrong one.',
    instead: 'The class that follows the reading direction: ms-4, start-0, text-end. The rule can rewrite it for you.',
    exceptions: 'The phone frame, whose buttons do not move with the language, and Tooltip, which measures where there is room.',
  },
];

export default function LintRulesSection() {
  return (
    <>
      <Note>
        <p>
          Four rules read <code>src/components</code> and <code>src/app</code>. What they find is an error, in{' '}
          <code>npm run lint</code> and in every pull request. Their code is in <code>eslint-rules</code>.
        </p>
        <p>If a line has a good reason to break one, switch the rule off for that line and write the reason beside it.</p>
      </Note>
      {RULES.map((rule) => (
        <Part key={rule.name} title={rule.title}>
          <p dir="ltr" className="type-ui-data mb-8 text-start text-quiet">
            {rule.name}
          </p>
          <Terms
            terms={[
              { name: 'Finds', text: rule.finds },
              { name: 'Write instead', text: rule.instead },
              { name: 'Not checked', text: rule.exceptions },
            ]}
          />
        </Part>
      ))}
    </>
  );
}
