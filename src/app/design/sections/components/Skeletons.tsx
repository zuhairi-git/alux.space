import React from 'react';
import Divider from '@/components/ui/Divider';
import Skeleton from '@/components/ui/Skeleton';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';

export default function SkeletonSection() {
  return (
    <DemoSection code={`import { Skeleton } from '@/design-system';

<Skeleton variant="text" lines={3} />
<Skeleton variant="circular" width={48} />
<Skeleton variant="rectangular" height={120} />`}>
      <div className="space-y-6">
        <div>
          <DemoLabel>Text Lines</DemoLabel>
          <div className="max-w-md">
            <Skeleton variant="text" lines={3} />
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Circular</DemoLabel>
          <div className="flex gap-4">
            <Skeleton variant="circular" width={32} />
            <Skeleton variant="circular" width={48} />
            <Skeleton variant="circular" width={64} />
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Rectangular</DemoLabel>
          <Skeleton variant="rectangular" height={100} />
        </div>
        <Divider />
        <div>
          <DemoLabel>Card Placeholder</DemoLabel>
          <div className="flex gap-4 items-start">
            <Skeleton variant="circular" width={48} />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" lines={2} />
            </div>
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
