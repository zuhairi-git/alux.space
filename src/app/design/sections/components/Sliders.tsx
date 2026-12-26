'use client';

import React, { useState } from 'react';
import Divider from '@/components/ui/Divider';
import Slider from '@/components/ui/Slider';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';

const HOURS = { min: 0.5, max: 8, step: 0.5 };

export default function SliderSection() {
  const [plain, setPlain] = useState(40);
  const [percent, setPercent] = useState(25);
  const [hours, setHours] = useState(2.5);
  const [lowest, setLowest] = useState(0);
  const [highest, setHighest] = useState(100);
  const [accent, setAccent] = useState(60);

  return (
    <DemoSection
      code={`import { Slider } from '@/design-system';

<Slider label="Amount" value={value} onChange={setValue} />

// The value as people read it
<Slider
  label="Share of traffic"
  value={share}
  onChange={setShare}
  valueText={\`\${share}%\`}
  helperText="The rest keeps the current version."
/>

// Its own range and step
<Slider label="Time saved" min={0.5} max={8} step={0.5} value={hours} onChange={setHours} />

<Slider label="Locked" value={70} onChange={() => {}} disabled />`}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          <div>
            <DemoLabel>Default</DemoLabel>
            <Slider label="Amount" value={plain} onChange={setPlain} />
          </div>
          <div>
            <DemoLabel>Value Text and Helper Text</DemoLabel>
            <Slider
              label="Share of traffic"
              value={percent}
              onChange={setPercent}
              valueText={`${percent}%`}
              helperText="The rest keeps the current version."
            />
          </div>
          <div>
            <DemoLabel>Own Range and Step</DemoLabel>
            <Slider
              label="Time saved"
              {...HOURS}
              value={hours}
              onChange={setHours}
              valueText={`${hours} h`}
              helperText="From half an hour to 8 hours, in half-hour steps."
            />
          </div>
          <div>
            <DemoLabel>Disabled</DemoLabel>
            <Slider label="Locked" value={70} onChange={() => {}} helperText="This one cannot be changed." disabled />
          </div>
          <div>
            <DemoLabel>Lowest Value</DemoLabel>
            <Slider label="Amount" value={lowest} onChange={setLowest} />
          </div>
          <div>
            <DemoLabel>Highest Value</DemoLabel>
            <Slider label="Amount" value={highest} onChange={setHighest} />
          </div>
        </div>
        <Divider />
        <div data-project="market-intelligence" className="md:max-w-[calc(50%-1.25rem)]">
          <DemoLabel>Inside a Case Study</DemoLabel>
          <Slider
            label="Amount"
            value={accent}
            onChange={setAccent}
            helperText="Under data-project the fill takes the accent of that project."
          />
        </div>
        <p className="type-ui-body text-muted-foreground">
          A native range input: arrow keys move one step, Home and End go to the ends, and in a right-to-left page it
          runs from the right.
        </p>
      </div>
    </DemoSection>
  );
}
