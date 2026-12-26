import React from 'react';
import Skeleton from '@/components/ui/Skeleton';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function SkeletonSection() {
  return (
    <>
      <Samples>
        <Sample name="text" note="Lines of text. The last one is shorter.">
          <div className="max-w-md">
            <Skeleton variant="text" lines={3} />
          </div>
        </Sample>
        <Sample name="rectangular" note="A picture or a chart, at its final height, so that nothing jumps.">
          <Skeleton variant="rectangular" height={160} />
        </Sample>
        <Sample name="circular" note="An avatar or an icon.">
          <Skeleton variant="circular" width={56} />
        </Sample>
      </Samples>
      <Usage
        code={`import { Skeleton } from '@/design-system';

<Skeleton variant="rectangular" height={160} />
<Skeleton variant="text" lines={3} decorative />   // decorative: another one already says "loading"`}
      />
    </>
  );
}
