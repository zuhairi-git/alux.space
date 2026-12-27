'use client';

import React, { useId, useState } from 'react';
import Icon from '@/components/ui/Icon';
import type { ComponentEntry } from '@/design-system/components';
import PropsTable from './PropsTable';

/** One entry of the component reference: closed it is a name and a path, open it is the reference. */
export default function ComponentRow({ entry }: { entry: ComponentEntry }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <li data-open={open || undefined}>
      <h2>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={panelId}>
          <span className="type-h3">
            <span className="mark-sweep">{entry.name}</span>
          </span>
          <Icon name={open ? 'horizontal_rule' : 'add'} size="sm" />
          <span className="type-ui-body text-quiet">{entry.does}</span>
        </button>
      </h2>
      <div id={panelId}>
        {open && (
          <div className="guide-entry">
            <p dir="ltr" className="type-ui-data text-start text-quiet wrap-anywhere">
              {entry.path}
            </p>
            <PropsTable entry={entry} />
            {entry.a11y.length > 0 && (
              <div>
                <h3 className="type-ui-body font-semibold">Accessibility</h3>
                <ul className="type-ui-body mt-1">
                  {entry.a11y.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
