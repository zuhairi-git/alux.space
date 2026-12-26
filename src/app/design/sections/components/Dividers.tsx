import React from 'react';
import Divider from '@/components/ui/Divider';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';

export default function DividersSection() {
  return (
    <DemoSection code={`import { Divider } from '@/design-system';

<Divider />
<Divider label="Or continue with" />

// Vertical (inside a flex row)
<div className="flex items-center gap-4 h-10">
  <span>Left</span>
  <Divider orientation="vertical" />
  <span>Right</span>
</div>`}>
      <div className="space-y-6">
        <div>
          <DemoLabel>Horizontal</DemoLabel>
          <Divider />
        </div>
        <div>
          <DemoLabel>With Label</DemoLabel>
          <Divider label="Or continue with" />
        </div>
        <div>
          <DemoLabel>Vertical</DemoLabel>
          <div className="flex items-center gap-4 h-10">
            <span className="type-ui-body text-muted-foreground">Section A</span>
            <Divider orientation="vertical" />
            <span className="type-ui-body text-muted-foreground">Section B</span>
            <Divider orientation="vertical" />
            <span className="type-ui-body text-muted-foreground">Section C</span>
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
