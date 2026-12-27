import React from 'react';
import { Part } from '../../shared/Samples';

const GUIDES = [
  {
    title: 'Change a colour',
    note: 'The colours of a world are written once, in src/design-system/worlds/scenes.css.',
    steps: [
      'Change the colour of the scene there, in the light and in the dark block of the world.',
      'The names the site uses, such as --primary and --foreground, follow by themselves. That happens in worlds/base.css.',
      'Open Colour here and read the measured contrast. Nothing may fall under 4.5:1.',
    ],
  },
  {
    title: 'Add a component',
    note: 'Check first that no existing one does the job with a new variant.',
    steps: [
      'Write it in src/components/ui, with tokens and type roles only.',
      'Export it from src/design-system/index.ts if more than one part of the site uses it.',
      'Describe its props and its accessibility in src/design-system/components.ts.',
      'Add a page with live examples in src/app/design/sections/components.',
      'List the page in src/app/design/sections.ts, and connect the two in registry.ts.',
    ],
  },
  {
    title: 'Add a world',
    note: 'The head of src/worlds/registry.ts keeps the full list. In short:',
    steps: [
      'Its id in src/worlds/types.ts, and one entry in the registry.',
      'Its colours in worlds/scenes.css, its typefaces and motion in a file of its own.',
      'Its door in src/scenery/doors.ts, and its drawings or pictures in src/scenery.',
      'Its words in all eight languages.',
    ],
  },
  {
    title: 'Before it is done',
    note: 'The same for every change.',
    steps: [
      'npm run lint, npm run lint:text, npm run lint:locales and npx tsc --noEmit pass.',
      'It works at 1440, 820 and 390 pixels, in light and in dark, and nothing runs over at 360.',
      'It works in English and in Arabic, where the page runs from right to left.',
      'It works with the keyboard alone, and the focus is always visible.',
      'With motion switched off, everything is there and in order.',
      'It can be read in all four worlds.',
    ],
  },
];

export default function ContributingSection() {
  return (
    <div className="guide-tasks">
      {GUIDES.map((guide) => (
        <Part key={guide.title} title={guide.title}>
          <p className="type-lead">{guide.note}</p>
          <ol className="guide-track">
            {guide.steps.map((step) => (
              <li key={step} className="type-body measure-reading">
                {step}
              </li>
            ))}
          </ol>
        </Part>
      ))}
    </div>
  );
}
