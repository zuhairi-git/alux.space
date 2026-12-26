'use client';

import React, { useId, useState } from 'react';
import Icon from '@/components/ui/Icon';
import type { ComponentEntry } from '@/design-system/components';
import PropsTable from './PropsTable';

function Words({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="grid gap-x-10 gap-y-1 sm:grid-cols-[9rem_minmax(0,1fr)]">
      <h3 className="type-ui-body font-semibold">{title}</h3>
      <ul className="type-ui-body flex flex-wrap gap-x-5 gap-y-1">
        {items.map((item) => (
          <li key={item} dir="auto" className="wrap-anywhere">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One entry of the component registry: closed it is a name and a path, open it is the reference. */
export default function ComponentRow({ entry }: { entry: ComponentEntry }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <li>
      <h2>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mark-fill group -mx-page flex w-[calc(100%+2*var(--page-gutter))] cursor-pointer items-center gap-x-8 px-page py-3 text-start focus-visible:-outline-offset-4"
        >
          <span className="min-w-0 flex-1 md:grid md:grid-cols-2 md:items-baseline md:gap-x-8">
            <span className="type-h3 block">
              <span className={open ? '' : 'mark-sweep'}>{entry.name}</span>
            </span>
            <span dir="ltr" className="type-ui-body block text-start text-quiet wrap-anywhere">
              {entry.path}
            </span>
          </span>
          <Icon name={open ? 'horizontal_rule' : 'add'} size="lg" />
        </button>
      </h2>

      <div id={panelId}>
        {open && (
          <div className="space-y-6 pt-4 pb-10">
            <PropsTable entry={entry} />
            <Words title="Variants" items={entry.variants} />
            <Words title="Tokens" items={entry.tokens} />
            <Words title="Accessibility" items={entry.a11y} />
          </div>
        )}
      </div>
    </li>
  );
}
