import React, { Suspense } from 'react';
import SectionView from './SectionView';

/** The design showcase: /design is the overview, /design?s=<id> one section (see registry.ts). */
export default function DesignSystemPage() {
  return (
    <Suspense>
      <SectionView />
    </Suspense>
  );
}
