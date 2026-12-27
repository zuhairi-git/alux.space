'use client';

import React, { useState } from 'react';
import Segmented from '@/components/ui/Segmented';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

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
  const [large, setLarge] = useState('after');
  const [device, setDevice] = useState('web');
  const [stage, setStage] = useState('define');

  return (
    <>
      <Samples>
        <Sample name="md" note="Plain words. The chosen one has the accent and a line under it. For a long list use a select, for whole panels use tabs.">
          <Segmented label="View" options={VIEWS} value={view} onChange={setView} />
        </Sample>
        <Sample name="lg" note="For the choice a whole demo depends on.">
          <Segmented label="View, large" size="lg" options={VIEWS} value={large} onChange={setLarge} />
        </Sample>
        <Sample name="With icons">
          <Segmented label="Device" options={DEVICES} value={device} onChange={setDevice} />
        </Sample>
        <Sample name="More than one line" note="The words wrap when there is no room for all of them.">
          <div className="max-w-xs">
            <Segmented label="Stage" options={STAGES} value={stage} onChange={setStage} />
          </div>
        </Sample>
        <Sample name="Disabled">
          <Segmented label="View, disabled" options={VIEWS} value="before" onChange={() => {}} disabled />
        </Sample>
      </Samples>
      <Usage
        title="Code and keyboard"
        code={`import { Segmented } from '@/design-system';

// Tab reaches the group once. Arrow keys, Home and End move the choice.
<Segmented
  label="View"
  options={[
    { value: 'before', label: 'Before' },
    { value: 'after', label: 'After' },
  ]}
  value={view}
  onChange={setView}
/>`}
      />
    </>
  );
}
