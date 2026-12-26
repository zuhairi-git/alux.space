'use client';

import React from 'react';
import { fitTitle } from '@/utils/title-size';
import Input from './Input';
import Segmented, { type SegmentedOption } from './Segmented';

interface LibraryTopProps {
  title: string;
  lead: string;
  /** Beside the lead: links to related pages. */
  children?: React.ReactNode;
  filter: {
    label: string;
    options: SegmentedOption<string>[];
    value: string;
    onChange: (value: string) => void;
  };
  /** Leave it out for a list that is quicker to scan than to search. */
  search?: { placeholder: string; value: string; onChange: (value: string) => void };
}

/**
 * LibraryTop — the opening of a page that is a list (articles, episodes,
 * prompts): a very large title, one line of support, and the filter and search
 * as plain words right above the first rule.
 */
export default function LibraryTop({ title, lead, children, filter, search }: LibraryTopProps) {
  return (
    <header className="px-page pt-8 pb-5 lg:pt-10">
      <div className="@container">
        <h1 className="type-title -ms-[0.04em]" style={fitTitle(title)}>
          {title}
        </h1>
      </div>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-14 gap-y-4 lg:mt-7">
        <p className="type-lead measure-lead">{lead}</p>
        {children}
      </div>

      <div className="mt-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mt-14">
        <Segmented size="lg" {...filter} />
        {search && (
          <div className="w-full sm:w-80">
            <Input
              type="search"
              variant="line"
              value={search.value}
              onChange={(event) => search.onChange(event.target.value)}
              placeholder={search.placeholder}
              aria-label={search.placeholder}
            />
          </div>
        )}
      </div>
    </header>
  );
}
