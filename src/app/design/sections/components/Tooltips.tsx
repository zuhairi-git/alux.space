import React from 'react';
import Button from '@/components/ui/Button';
import Tooltip from '@/components/ui/Tooltip';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';

export default function TooltipsSection() {
  return (
    <DemoSection code={`import { Button, Tooltip } from '@/design-system';

<Tooltip text="I appear on hover">
  <Button variant="secondary" size="sm">Hover me</Button>
</Tooltip>`}>
      <div>
        <DemoLabel className="mb-4">Hover over each button</DemoLabel>
        <div className="flex flex-wrap gap-4">
          {['Top tooltip', 'Another tooltip', 'With longer text that wraps nicely', 'Quick tip'].map((text) => (
            <Tooltip key={text} text={text}>
              <Button variant="secondary" size="sm">
                {text.split(' ').slice(0, 2).join(' ')}
              </Button>
            </Tooltip>
          ))}
        </div>
      </div>
    </DemoSection>
  );
}
