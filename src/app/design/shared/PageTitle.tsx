import React from 'react';
import Heading from '@/components/ui/Heading';
import { fitTitle } from '@/utils/title-size';

/** The top of a page: its name and one line on what it covers. */
export default function PageTitle({ title, summary }: { title: string; summary: React.ReactNode }) {
  return (
    <header className="guide-title">
      <Heading level={1} size="display" className="text-balance" style={fitTitle(title, 'display')}>
        {title}
      </Heading>
      <p className="type-lead measure-lead mt-5 text-pretty">{summary}</p>
    </header>
  );
}
