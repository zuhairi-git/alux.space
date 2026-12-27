'use client';

import React, { useState } from 'react';
import Input from '@/components/ui/Input';
import Icon from '@/components/ui/Icon';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function InputsSection() {
  const [value, setValue] = useState('');
  return (
    <>
      <Samples>
        <Sample name="With a label" note="The label stays above the field. A placeholder is an example, not a label.">
          <Input className="max-w-md" label="Email" placeholder="you@example.com" type="email" />
        </Sample>
        <Sample name="With a hint" note="What the answer is for, or what it should look like.">
          <Input
            className="max-w-md"
            label="Name"
            helperText="As you want to be addressed"
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </Sample>
        <Sample name="With an error" note="Say what to do, not only that it is wrong.">
          <Input className="max-w-md" label="Email" defaultValue="name.example.com" error="Add the @ and what comes after it" />
        </Sample>
        <Sample name="line" note="For a search beside a list. It starts exactly at the edge; in a form the words stand a hair inside.">
          <Input className="max-w-md" variant="line" type="search" aria-label="Search the list" placeholder="Search" />
        </Sample>
        <Sample name="With an icon">
          <Input className="max-w-md" type="search" aria-label="Search" placeholder="Search" leftIcon={<Icon name="search" size="md" />} />
        </Sample>
        <Sample name="Disabled">
          <Input className="max-w-md" label="Language" defaultValue="English" disabled />
        </Sample>
      </Samples>
      <Usage
        code={`import { Icon, Input } from '@/design-system';

<Input label="Email" type="email" placeholder="you@example.com" />
<Input label="Name" helperText="As you want to be addressed" />
<Input label="Email" error="Add the @ and what comes after it" />
<Input type="search" aria-label="Search" leftIcon={<Icon name="search" />} />
<Input variant="line" type="search" aria-label="Search the list" placeholder="Search" />`}
      />
    </>
  );
}
