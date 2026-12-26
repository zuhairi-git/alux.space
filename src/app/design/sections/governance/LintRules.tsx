import React from 'react';
import { Note, Sample, Samples } from '../../shared/Samples';

const RULES: { name: string; finds: string; instead: string; exceptions: string }[] = [
  {
    name: 'no-hardcoded-colors',
    finds: 'A colour written as a hex value in a component.',
    instead: 'A class such as bg-fill or text-quiet, or var(--token) from tokens.css.',
    exceptions: 'The app prototypes, which have palettes of their own.',
  },
  {
    name: 'no-raw-html-elements',
    finds: 'A button, input or select written by hand.',
    instead: 'Button, Input or Select from src/components/ui. A link that looks like a button uses getButtonClassName().',
    exceptions: 'The components in src/components/ui, the app prototypes and these design pages.',
  },
  {
    name: 'no-arbitrary-type',
    finds: 'Type set by hand: a size in brackets, a weight above bold, or the name of a typeface.',
    instead: 'A type role, or Text, Heading or Prose.',
    exceptions: 'The studio around the app prototypes. The apps use the type scales of iOS and Android.',
  },
  {
    name: 'no-physical-css',
    // eslint-disable-next-line design-system/no-physical-css -- the classes the rule finds
    finds: 'A class that names a side: ml-4, left-0, text-right. On Arabic and Persian pages it would stay on the wrong one.',
    instead: 'The class that follows the reading direction: ms-4, start-0, text-end. The rule can rewrite it for you.',
    exceptions: 'The phone frame, whose buttons do not move with the language, and Tooltip, which measures where there is room.',
  },
];

export default function LintRulesSection() {
  return (
    <>
      <Note className="mb-10">
        <p>
          All four are errors in <code>src/components</code> and <code>src/app</code>. <code>npm run lint</code> runs them,
          and so does every pull request. Their code is in <code>eslint-rules</code>.
        </p>
        <p>
          If a line has a good reason to break one, switch the rule off for that line and write the reason beside it.
        </p>
      </Note>
      <Samples>
        {RULES.map((rule) => (
          <Sample key={rule.name} name={<span className="wrap-anywhere">{rule.name}</span>}>
            <dl className="type-body measure-reading space-y-4">
              <div>
                <dt className="font-semibold">Finds</dt>
                <dd>{rule.finds}</dd>
              </div>
              <div>
                <dt className="font-semibold">Write instead</dt>
                <dd>{rule.instead}</dd>
              </div>
              <div>
                <dt className="font-semibold">Not checked</dt>
                <dd>{rule.exceptions}</dd>
              </div>
            </dl>
          </Sample>
        ))}
      </Samples>
    </>
  );
}
