import React from 'react';
import Heading from '@/components/ui/Heading';

/** The top of every design page: its name, large, and one line on what it covers. */
export default function PageTitle({ title, summary }: { title: string; summary: React.ReactNode }) {
  return (
    <header className="mb-10 lg:mb-14">
      <Heading level={1} size="display" className="wrap-anywhere">
        {title}
      </Heading>
      <p className="type-lead measure-lead mt-5">{summary}</p>
    </header>
  );
}
