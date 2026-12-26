import React, { Suspense } from 'react';
import OldAddress from './OldAddress';
import Overview from './Overview';

/** The design system. Its sections are at /design/<id> (sections.ts). */
export default function DesignSystemPage() {
  return (
    <>
      <Suspense>
        <OldAddress />
      </Suspense>
      <Overview />
    </>
  );
}
