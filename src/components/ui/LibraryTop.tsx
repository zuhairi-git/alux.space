'use client';

import React from 'react';
import { fitTitle } from '@/utils/title-size';
import Input from './Input';
import Segmented, { type SegmentedOption } from './Segmented';
import '@/components/blog/room.css';

interface LibraryTopProps {
  title: string;
  lead: string;
  /** Under the lead: links to related pages. */
  children?: React.ReactNode;
  /** What stands beside the title, such as the newest article. */
  beside?: React.ReactNode;
}

/** LibraryTop: the first view of a page that is a list (articles, prompts). Its title, and what stands beside it. */
export default function LibraryTop({ title, lead, children, beside }: LibraryTopProps) {
  // An "&" goes with the word after it.
  const whole = title.replace(/ & /g, ' &\u00A0');
  return (
    <header className={`read-top ${beside ? 'read-top--beside' : ''}`}>
      <div className="read-words">
        <h1 className="read-title type-title" style={fitTitle(whole)}>
          {whole}
        </h1>
        <p className="type-lead">{lead}</p>
        {children && <div className="read-ways type-lead">{children}</div>}
      </div>
      {beside}
    </header>
  );
}

interface LibraryToolsProps {
  filter: {
    label: string;
    options: SegmentedOption<string>[];
    value: string;
    onChange: (value: string) => void;
  };
  /** Leave it out for a list that is quicker to scan than to search. */
  search?: { placeholder: string; value: string; onChange: (value: string) => void };
}

/** The filter and the search, as plain words above the list they change. */
export function LibraryTools({ filter, search }: LibraryToolsProps) {
  return (
    <div className="read-tools">
      <Segmented size="lg" {...filter} />
      {search && (
        <Input
          type="search"
          variant="line"
          value={search.value}
          onChange={(event) => search.onChange(event.target.value)}
          placeholder={search.placeholder}
          aria-label={search.placeholder}
        />
      )}
    </div>
  );
}
