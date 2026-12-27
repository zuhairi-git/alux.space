import React from 'react';
import Progress from '@/components/ui/Progress';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function ProgressSection() {
  return (
    <>
      <Samples>
        <Sample name="linear" note="A line that fills with the accent. sm, md and lg differ in thickness.">
          <div className="max-w-md space-y-6">
            <Progress value={25} size="sm" label="Read" showValue />
            <Progress value={65} size="md" label="Uploaded" showValue />
            <Progress value={90} size="lg" label="Translated" showValue />
          </div>
        </Sample>
        <Sample name="circular" note="Where there is no room for a bar. 32, 48 and 64 pixels.">
          <div className="flex items-end gap-8">
            <Progress value={33} variant="circular" size="sm" label="Read" />
            <Progress value={65} variant="circular" size="md" label="Uploaded" />
            <Progress value={88} variant="circular" size="lg" label="Translated" showValue />
          </div>
        </Sample>
      </Samples>
      <Usage
        code={`import { Progress } from '@/design-system';

<Progress value={65} label="Uploaded" showValue />
<Progress value={88} variant="circular" size="lg" label="Translated" showValue />`}
      />
    </>
  );
}
