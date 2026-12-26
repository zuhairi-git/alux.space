import React from 'react';
import Skeleton from '@/components/ui/Skeleton';

/** Shown for the moment it takes to fetch a section. */
export default function SectionLoading() {
  return (
    <div data-section-loading className="space-y-4">
      <Skeleton variant="rectangular" height={160} />
      <Skeleton variant="text" lines={3} decorative />
    </div>
  );
}
