import React from 'react';
import Divider from '@/components/ui/Divider';
import Progress from '@/components/ui/Progress';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';

export default function ProgressSection() {
  return (
    <DemoSection code={`import { Progress } from '@/design-system';

// Linear
<Progress value={65} label="Upload" showValue />

// Circular
<Progress value={75} variant="circular" size="lg" showValue />`}>
      <div className="space-y-6">
        <div>
          <DemoLabel>Linear</DemoLabel>
          <div className="space-y-4 max-w-md">
            <Progress value={25} size="sm" label="Basic (sm)" showValue />
            <Progress value={65} size="md" label="Upload progress" showValue />
            <Progress value={90} size="lg" label="Almost done (lg)" showValue />
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Circular</DemoLabel>
          <div className="flex items-end gap-6">
            <Progress value={33} variant="circular" size="sm" showValue />
            <Progress value={65} variant="circular" size="md" showValue />
            <Progress value={88} variant="circular" size="lg" showValue />
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
