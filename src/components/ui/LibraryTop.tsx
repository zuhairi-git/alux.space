'use client';

import React from 'react';
import Image from 'next/image';
import { fitTitle } from '@/utils/title-size';
import Input from './Input';
import Segmented, { type SegmentedOption } from './Segmented';
import '@/components/blog/room.css';

interface LibraryTopProps {
  title: string;
  lead: string;
  /** Under the lead: links to related pages. */
  children?: React.ReactNode;
  /** The one opening of the page, in the wall beside the title. */
  opening: React.ReactNode;
  /** The picture behind it, when it is one: its light lies on the floor. */
  light?: string;
  /** What stands on the floor before the opening. */
  standing?: React.ReactNode;
}

/**
 * LibraryTop: the first view of a page that is a list (articles, prompts). A wall with the
 * title on it, an opening beside it, and the floor its light falls on.
 */
export default function LibraryTop({ title, lead, children, opening, light, standing }: LibraryTopProps) {
  // An "&" goes with the word after it.
  const whole = title.replace(/ & /g, ' &\u00A0');
  return (
    <header className="read-top" data-under-header="">
      <div className="read-wall read-boards">
        <div className="read-words">
          <h1 className="read-title type-title" style={fitTitle(whole)}>
            {whole}
          </h1>
          <p className="type-lead">{lead}</p>
          {children && <div className="read-ways type-lead">{children}</div>}
        </div>
        <div className="read-opening">{opening}</div>
      </div>
      <div className="read-ground">
        <div className="read-floor" aria-hidden="true">
          <span className="read-plane">
            <span className="read-light">{light && <Image src={light} alt="" fill sizes="96px" />}</span>
          </span>
        </div>
        {standing}
      </div>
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
