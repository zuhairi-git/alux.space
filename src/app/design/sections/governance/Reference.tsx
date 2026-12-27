import React from 'react';
import { getByCategory, type ComponentEntry } from '@/design-system/components';
import ComponentRow from '../../shared/ComponentRow';
import { Part } from '../../shared/Samples';

const CATEGORIES: { id: ComponentEntry['category']; title: string }[] = [
  { id: 'primitive', title: 'Small parts' },
  { id: 'composite', title: 'Made of others' },
  { id: 'space', title: 'With depth' },
  { id: 'section', title: 'Parts of a page' },
  { id: 'a11y', title: 'For access' },
  { id: 'layout', title: 'Around every page' },
];

export default function ReferenceSection() {
  return (
    <div className="guide-reference">
      {CATEGORIES.map(({ id, title }) => (
        <Part key={id} id={id} title={title}>
          <ul className="guide-entries">
            {getByCategory(id).map((entry) => (
              <ComponentRow key={entry.name} entry={entry} />
            ))}
          </ul>
        </Part>
      ))}
    </div>
  );
}
