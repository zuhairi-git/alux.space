import React from 'react';
import { Sample, Samples } from '../../shared/Samples';

const GUIDES = [
  {
    title: 'Change a token',
    note: 'A value is written down in one place: src/design-system/tokens.css.',
    steps: [
      'Look for an existing token first. A new one needs a use that none of them has.',
      'Set a colour in both the light and the dark block. Everything else needs one value.',
      'Give it a Tailwind name in tailwind.config.js if components should use it as a class.',
      'Give it a value in src/design-system/worlds/base.css if the other worlds need their own.',
      'Show it here: colours in sections/foundations/Colors.tsx, spaces and lines in Spacing.tsx.',
    ],
  },
  {
    title: 'Add a component',
    note: 'Check first that no existing one does the job with a new variant.',
    steps: [
      'Write it in src/components/ui, with tokens and type roles only.',
      'Describe it in src/design-system/components.ts: props, variants, tokens and accessibility.',
      'Export it from src/design-system/index.ts if more than one part of the site uses it.',
      'Add a section with live samples in src/app/design/sections/components.',
      'List the section in src/app/design/registry.ts. The sidebar and the overview read that file.',
    ],
  },
  {
    title: 'Add a page of its own here',
    note: 'For something too large for a section, like the case-study kit.',
    steps: [
      'Create src/app/design/<name>/page.tsx and start it with PageTitle.',
      'List it in src/app/design/registry.ts with its address.',
    ],
  },
  {
    title: 'Before it is done',
    note: 'The same list for every change.',
    steps: [
      'npm run lint and npx tsc --noEmit pass.',
      'It works at 1440, 768 and 390 pixels, in light and in dark.',
      'It works in English and in Arabic, where the page runs from right to left.',
      'It works with the keyboard alone, and the focus is always visible.',
      'With less motion switched on, nothing moves.',
      'It can be read in the other four worlds.',
    ],
  },
];

export default function ContributingSection() {
  return (
    <Samples>
      {GUIDES.map((guide) => (
        <Sample key={guide.title} name={guide.title} note={guide.note}>
          <ol className="type-body measure-reading list-decimal space-y-2 ps-6">
            {guide.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Sample>
      ))}
    </Samples>
  );
}
