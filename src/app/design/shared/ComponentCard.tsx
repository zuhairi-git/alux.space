'use client';

import React, { useId, useState } from 'react';
import Icon from '@/components/ui/Icon';
import type { ComponentEntry } from '@/design-system/components';
import PropsTable from './PropsTable';

/** One entry of the component registry: closed it is a name and a path, open it is the reference. */
export default function ComponentCard({ entry }: { entry: ComponentEntry }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div className="theme-card-flex p-5 rounded-xl">
      <h2>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panelId}
          className="w-full min-h-11 flex items-center justify-between gap-3 text-start cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
        >
          <span className="min-w-0">
            <span className="block type-ui-heading">{entry.name}</span>
            <span className="block type-ui-meta font-mono text-muted-foreground wrap-anywhere">{entry.path}</span>
          </span>
          <Icon name={open ? 'expand_less' : 'expand_more'} size="xs" className="text-muted-foreground" />
        </button>
      </h2>

      <div id={panelId}>
        {open && (
          <div className="mt-4 space-y-3">
            {entry.variants.length > 0 && (
              <ul className="flex flex-wrap gap-1.5" aria-label="Variants">
                {entry.variants.map((variant) => (
                  <li key={variant} className="px-2 py-0.5 type-ui-meta font-mono rounded-full bg-primary/10 text-primary">
                    {variant}
                  </li>
                ))}
              </ul>
            )}

            <PropsTable entry={entry} />

            {entry.tokens.length > 0 && (
              <div>
                <h3 className="type-ui-meta font-medium text-muted-foreground">Tokens:</h3>
                <div className="flex flex-wrap gap-1 mt-1">
                  {entry.tokens.map((token) => (
                    <code key={token} className="type-ui-meta px-1.5 py-0.5 rounded bg-foreground/8 font-mono">
                      {token}
                    </code>
                  ))}
                </div>
              </div>
            )}

            {entry.a11y.length > 0 && (
              <div>
                <h3 className="type-ui-meta font-medium text-muted-foreground">Accessibility:</h3>
                <ul className="mt-1 list-disc list-inside type-ui-meta text-muted-foreground">
                  {entry.a11y.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
