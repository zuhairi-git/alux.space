import React from 'react';
import Link from 'next/link';
import Heading from '@/components/ui/Heading';
import { marked } from '@/utils/marked';
import { designGroups, pageHref } from './registry';

/** What /design shows when no section is chosen. */
export default function Overview() {
  return (
    <>
      <Heading level={1} size="statement" className="max-w-[22ch]">
        {marked('The design system of alux.space: paper, ink, thin rules and ==one yellow highlighter==.', { animate: true })}
      </Heading>

      {designGroups.map((group) => (
        <section key={group.title} className="pt-section">
          <h2 className="type-h2 mb-5">{group.title}</h2>
          <ul className="ruled-list">
            {group.entries.map((entry) => (
              <li key={entry.id}>
                <Link
                  href={pageHref(entry)}
                  className="grid items-baseline gap-x-10 gap-y-1 py-4 xl:grid-cols-[17rem_minmax(0,1fr)]"
                >
                  <span className="type-h3">
                    <span className="mark-sweep">{entry.label}</span>
                  </span>
                  <span className="type-ui-body text-quiet">{entry.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
