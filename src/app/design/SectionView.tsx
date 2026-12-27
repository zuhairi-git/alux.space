'use client';

import React from 'react';
import { findSection } from './registry';
import PageTitle from './shared/PageTitle';

/** A section: its name beside an opening, then what it shows. */
export default function SectionView({ id }: { id: string }) {
  const section = findSection(id);
  if (!section) return null;
  const { label, summary, Body } = section;
  return (
    <>
      <PageTitle id={id} title={label} summary={summary} />
      <Body />
    </>
  );
}
