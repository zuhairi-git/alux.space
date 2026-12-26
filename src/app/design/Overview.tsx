import React from 'react';
import Link from 'next/link';
import Heading from '@/components/ui/Heading';
import Icon from '@/components/ui/Icon';
import { designGroups, pageHref, sectionHref } from './registry';

/** What /design shows when no section is chosen. */
export default function Overview() {
  return (
    <div>
      <Heading level={1} size="h3" className="font-bold mb-2">
        Design System
      </Heading>
      <p className="type-ui-body text-muted-foreground max-w-2xl mb-8">
        A living catalogue of design tokens, components, and patterns used across alux.space. Select a section from the
        sidebar, or browse below.
      </p>
      <div className="space-y-8">
        {designGroups.map((group) => (
          <section key={group.title}>
            <h2 className="type-ui-body font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              {group.title}
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {group.entries.map((entry) => (
                <li key={entry.id} className="grid">
                  <Link
                    href={entry.Body ? sectionHref(entry.id) : pageHref(entry)}
                    className="theme-card-flex p-4 rounded-xl items-center gap-2 text-center group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                  >
                    <Icon
                      name={entry.icon}
                      size="lg"
                      className="text-muted-foreground group-hover:text-primary transition-colors"
                    />
                    <span className="type-ui-body font-medium">{entry.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
