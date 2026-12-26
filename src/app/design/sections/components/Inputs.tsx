'use client';

import React, { useState } from 'react';
import Input from '@/components/ui/Input';
import Icon from '@/components/ui/Icon';
import DemoSection from '../../shared/DemoSection';

export default function InputsSection() {
  const [value, setValue] = useState('');
  return (
    <DemoSection code={`import { Input } from '@/design-system';

<Input label="Email" placeholder="you@example.com" />
<Input label="Search" leftIcon={<Icon name="search" />} />
<Input error="This field is required" label="Name" />
<Input helperText="We'll never share your email" label="Email" />`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
        <Input label="Email" placeholder="you@example.com" type="email" />
        <Input
          label="Search"
          placeholder="Search..."
          leftIcon={<Icon name="search" size="md" />}
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter password"
          rightIcon={<Icon name="visibility" size="md" />}
        />
        <Input
          label="Name"
          placeholder="Enter name"
          error="This field is required"
        />
        <Input
          label="With helper"
          placeholder="you@example.com"
          helperText="We'll never share your email"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
        <Input
          label="Disabled"
          placeholder="Can't edit this"
          disabled
        />
      </div>
    </DemoSection>
  );
}
