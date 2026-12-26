'use client';

import React, { useState } from 'react';
import Select from '@/components/ui/Select';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

const OPTIONS = [
  { value: 'all', label: 'All subjects' },
  { value: 'design', label: 'Design' },
  { value: 'product', label: 'Product' },
  { value: 'ai', label: 'AI' },
];

export default function SelectSection() {
  const [selected, setSelected] = useState('');
  return (
    <>
      <Samples>
        <Sample name="With a label" note="The menu opens under the field. The chosen option has the accent.">
          <Select className="max-w-md" label="Subject" placeholder="Choose a subject" options={OPTIONS} value={selected} onChange={setSelected} />
        </Sample>
        <Sample name="With an error">
          <Select className="max-w-md" label="Subject" placeholder="Choose a subject" options={OPTIONS} error="Choose a subject to go on" />
        </Sample>
        <Sample name="Disabled">
          <Select className="max-w-md" label="Subject" placeholder="No subjects yet" options={OPTIONS} disabled />
        </Sample>
      </Samples>
      <Usage
        code={`import { Select } from '@/design-system';

<Select
  label="Subject"
  placeholder="Choose a subject"
  options={[
    { value: 'design', label: 'Design' },
    { value: 'product', label: 'Product' },
  ]}
  value={subject}
  onChange={setSubject}
/>`}
      />
    </>
  );
}
