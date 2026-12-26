'use client';

import React, { useState } from 'react';
import Segmented from '@/components/ui/Segmented';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';

const VIEWS = [
  { value: 'before', label: 'Before' },
  { value: 'after', label: 'After' },
];

const DEVICES = [
  { value: 'web', label: 'Web', icon: 'laptop_windows' },
  { value: 'ios', label: 'iOS', icon: 'ios' },
  { value: 'android', label: 'Android', icon: 'android' },
];

const STAGES = ['Discover', 'Define', 'Develop', 'Deliver', 'Measure', 'Improve'].map((label) => ({
  value: label.toLowerCase(),
  label,
}));

export default function SegmentedSection() {
  const [view, setView] = useState('before');
  const [device, setDevice] = useState('web');
  const [stage, setStage] = useState('define');
  const [accent, setAccent] = useState('after');

  return (
    <DemoSection
      code={`import { Segmented } from '@/design-system';

<Segmented
  label="View"
  options={[
    { value: 'before', label: 'Before' },
    { value: 'after', label: 'After' },
  ]}
  value={view}
  onChange={setView}
/>

// With icons: the selected option swaps its icon for a check
<Segmented
  label="Device"
  options={[
    { value: 'web', label: 'Web', icon: 'laptop_windows' },
    { value: 'ios', label: 'iOS', icon: 'ios' },
  ]}
  value={device}
  onChange={setDevice}
/>

<Segmented label="View" options={options} value="before" onChange={() => {}} disabled />`}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
          <div>
            <DemoLabel>Default</DemoLabel>
            <Segmented label="View" options={VIEWS} value={view} onChange={setView} />
          </div>
          <div>
            <DemoLabel>With Icons</DemoLabel>
            <Segmented label="Device" options={DEVICES} value={device} onChange={setDevice} />
          </div>
          <div>
            <DemoLabel>Disabled</DemoLabel>
            <Segmented label="View, disabled" options={VIEWS} value="before" onChange={() => {}} disabled />
          </div>
          <div data-project="market-intelligence">
            <DemoLabel>Inside a Case Study</DemoLabel>
            <Segmented label="View in the project accent" options={VIEWS} value={accent} onChange={setAccent} />
          </div>
        </div>
        <div>
          <DemoLabel>Wraps When There Is No Room</DemoLabel>
          <div className="max-w-xs">
            <Segmented label="Stage" options={STAGES} value={stage} onChange={setStage} />
          </div>
        </div>
        <p className="type-ui-body text-muted-foreground">
          One choice from a short set, all of it visible. Tab reaches the group once; arrow keys, Home and End move the
          choice. For a long list use Select, and for content that belongs to each option use Tabs.
        </p>
      </div>
    </DemoSection>
  );
}
