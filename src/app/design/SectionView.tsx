'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import Overview from './Overview';
import { findSection } from './registry';
import PageTitle from './shared/PageTitle';

/** Shows the section named by ?s=, and the overview when there is none by that name. */
export default function SectionView() {
  const section = findSection(useSearchParams().get('s'));
  if (!section?.Body) return <Overview />;
  const { Body } = section;

  return (
    <>
      <PageTitle title={section.label} summary={section.summary} />
      <Body />
    </>
  );
}
