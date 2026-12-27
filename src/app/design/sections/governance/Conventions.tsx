import React from 'react';
import Mark from '@/components/ui/Mark';
import { Part, Terms } from '../../shared/Samples';

const LOOK = [
  { name: 'No backgrounds', text: 'A graphic is the content, or it is not there. Nothing is drawn behind words.' },
  { name: 'Pictures in the flow', text: 'A picture has a place of its own beside or under the words, in a plain rectangle.' },
  {
    name: 'One accent',
    text: (
      <>
        The accent marks <Mark>the one thing</Mark> that matters now: a word, the current item, the main button.
      </>
    ),
  },
  { name: 'No boxes', text: 'No cards, panels, tiles or pills. A pale picture has a hairline round it, a demo stands on a lighter ground, words stand on the page.' },
  { name: 'Few lines', text: 'Room separates things. A hairline is for the rows of a table and for a word you can press.' },
  { name: 'Flat', text: 'No shadows, glows or gradients for the look of it. Only what opens over the page has a shadow.' },
  { name: 'Links you can see', text: 'A line under the words, or an arrow after them. Colour alone is never the sign.' },
  { name: 'Status in words', text: 'Passed, failed, at risk. The colour helps to find it and never says it alone.' },
  { name: 'Large enough to hit', text: 'Everything you press is at least 44 pixels high.' },
];

const CONTEXTS = [
  ['Colour', 'text-quiet, var(--primary)', 'text-gray-500, a hex value'],
  ['A colour of the world', 'var(--sc-wall-lit)', 'a copy of it'],
  // eslint-disable-next-line design-system/no-arbitrary-type -- the example of what not to write
  ['Type', 'type-body, <Heading level={2}>', 'text-[17px], font-black, uppercase'],
  // eslint-disable-next-line design-system/no-physical-css -- the example of what not to write
  ['Sides', 'ms-4, pe-6, start-0, text-start', 'ml-4, pr-6, left-0, text-left'],
  ['Motion', 'transform and opacity, var(--ease-out)', 'height, blur, a duration of its own'],
];

const FILES = [
  { name: 'worlds/scenes.css', text: 'Every colour of the four worlds, in light and in dark.' },
  { name: 'worlds/', text: 'Each world has a file for its typefaces and motion. base.css is the look of the app prototypes.' },
  { name: 'tokens.css', text: 'Turns the colours into the names the site uses. Also type sizes, spaces, lines, durations and layers.' },
  { name: 'typography.css', text: 'The type roles and links as classes.' },
  { name: 'controls.css', text: 'Buttons, fields, switches, dialogs and the focus ring.' },
  { name: 'space/', text: 'The three levels of motion, and the script that sets one before the first paint.' },
  { name: 'components.ts', text: 'The component reference on these pages.' },
];

const NAMES = [
  { name: 'Components', text: 'PascalCase: ChapterDivider.tsx' },
  { name: 'Hooks and functions', text: 'camelCase: useTranslations.ts' },
  { name: 'Addresses', text: 'kebab-case: case-study-kit' },
  { name: 'Tokens', text: '--what-which-size: --type-body-size, --space-4. The colours of a world start with --sc.' },
];

export default function ConventionsSection() {
  return (
    <>
      <Terms terms={LOOK} />

      <Part title="In code">
        <div dir="ltr" className="overflow-x-auto" tabIndex={0} role="region" aria-label="What to write in code">
          <table className="guide-measured type-ui-body">
            <thead>
              <tr>
                <th scope="col">For</th>
                <th scope="col">Write</th>
                <th scope="col">Not</th>
              </tr>
            </thead>
            <tbody>
              {CONTEXTS.map(([where, write, not]) => (
                <tr key={where}>
                  <th scope="row">{where}</th>
                  <td className="type-ui-data">{write}</td>
                  <td className="type-ui-data text-quiet">{not}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Part>

      <Part title="Where things are">
        <p className="type-body mb-10 text-quiet">All of it stands in src/design-system. The ideas of the worlds are in src/ideas.</p>
        <Terms terms={FILES} />
      </Part>

      <Part title="Names">
        <Terms terms={NAMES} />
      </Part>
    </>
  );
}
