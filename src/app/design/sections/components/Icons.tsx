import React from 'react';
import Icon from '@/components/ui/Icon';
import { Note, Part, Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const SIZES = [
  ['xs', '14'],
  ['sm', '16'],
  ['md', '20'],
  ['lg', '24'],
  ['xl', '32'],
  ['2xl', '48'],
] as const;

const GROUPS = [
  { label: 'Moving around', icons: ['home', 'menu', 'close', 'arrow_back', 'arrow_forward', 'arrow_upward', 'expand_more', 'expand_less'] },
  { label: 'Doing something', icons: ['search', 'settings', 'edit', 'download', 'share', 'add'] },
  { label: 'Kinds of content', icons: ['article', 'folder', 'code', 'language', 'bookmark', 'image'] },
  { label: 'Status', icons: ['check_circle', 'error', 'info', 'warning', 'visibility', 'schedule'] },
];

export default function IconsSection() {
  return (
    <>
      <Samples>
        {GROUPS.map((group) => (
          <Sample key={group.label} name={group.label}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
              {group.icons.map((name) => (
                <li key={name} className="flex items-center gap-3">
                  <Icon name={name} size="lg" />
                  <span className="type-ui-data wrap-anywhere">{name}</span>
                </li>
              ))}
            </ul>
          </Sample>
        ))}
        <Sample name="Sizes" note="In pixels. The drawing takes the size of a token, not of a class.">
          <ul className="flex flex-wrap items-end gap-x-8 gap-y-4">
            {SIZES.map(([size, pixels]) => (
              <li key={size} className="grid justify-items-start gap-2">
                <Icon name="search" size={size} />
                <span className="type-ui-body">
                  {size}, {pixels}
                </span>
              </li>
            ))}
          </ul>
        </Sample>
        <Sample name="Colour" note="An icon has the colour of the text around it. Quiet text has a quiet icon.">
          <p className="type-body flex items-center gap-2">
            <Icon name="schedule" /> Eight minutes
          </p>
          <p className="type-body mt-2 flex items-center gap-2 text-quiet">
            <Icon name="schedule" /> Eight minutes
          </p>
        </Sample>
      </Samples>

      <Part title="When to use one">
        <Note className="mb-10">
          <p>
            Use an icon where it is quicker than the word, such as closing, searching or playing. A heading, a row or a
            list of facts needs none. An icon never gets a coloured square or circle behind it.
          </p>
          <p>
            The drawings are Font Awesome Duotone Thin. Only the ones in use are sent to the visitor: after using a new
            one, run <code>npm run icons</code>.
          </p>
        </Note>
        <Usage
          code={`import { Icon } from '@/design-system';

<Icon name="search" size="md" />
<Icon name="error" purpose="standalone" label="Failed" />   // when there is no word beside it`}
        />
      </Part>
    </>
  );
}
