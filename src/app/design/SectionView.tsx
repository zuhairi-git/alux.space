'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Heading from '@/components/ui/Heading';
import Overview from './Overview';
import { findSection } from './registry';
import { BackgroundPreviewFrame, BackgroundPreviewToggle, type PreviewBackground } from './shared/BackgroundPreview';

/** Shows the section named by ?s=, and the overview when there is none by that name. */
export default function SectionView() {
  const section = findSection(useSearchParams().get('s'));
  const [background, setBackground] = useState<PreviewBackground>('theme');

  if (!section?.Body) return <Overview />;
  const { Body } = section;

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Heading level={1} size="h3" className="font-bold">
          {section.title ?? section.label}
        </Heading>
        {section.onPicture && <BackgroundPreviewToggle mode={background} onModeChange={setBackground} />}
      </div>
      {section.onPicture ? (
        <BackgroundPreviewFrame mode={background}>
          <Body />
        </BackgroundPreviewFrame>
      ) : (
        <Body />
      )}
    </div>
  );
}
