'use client';

import React, { useState } from 'react';
import Select from '@/components/ui/Select';
import DemoSection from '../../shared/DemoSection';

const OPTIONS = [
  { value: 'react', label: 'React' },
  { value: 'next', label: 'Next.js' },
  { value: 'vue', label: 'Vue' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
];

export default function SelectSection() {
  const [selected, setSelected] = useState('');
  return (
    <DemoSection code={`import { Select } from '@/design-system';

<Select
  label="Framework"
  placeholder="Choose a framework"
  options={[
    { value: 'react', label: 'React' },
    { value: 'next', label: 'Next.js' },
  ]}
  value={selected}
  onChange={setSelected}
/>
<Select label="With error" error="Selection required" options={options} />
<Select label="Disabled" disabled options={options} />`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl">
        <Select
          label="Framework"
          placeholder="Choose a framework"
          options={OPTIONS}
          value={selected}
          onChange={setSelected}
        />
        <Select
          label="With error"
          placeholder="Select..."
          options={OPTIONS}
          error="This field is required"
        />
        <Select
          label="Disabled"
          placeholder="Can't select"
          options={OPTIONS}
          disabled
        />
      </div>
    </DemoSection>
  );
}
