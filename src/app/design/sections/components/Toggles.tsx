'use client';

import React, { useState } from 'react';
import Toggle from '@/components/ui/Toggle';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function TogglesSection() {
  const [sound, setSound] = useState(true);
  const [captions, setCaptions] = useState(false);
  const [small, setSmall] = useState(true);
  return (
    <>
      <Samples>
        <Sample name="md" note="It takes effect at once. If something still has to be saved, use a checkbox and a button.">
          <div className="grid justify-items-start gap-4">
            <Toggle checked={sound} onChange={setSound} label="Sound" />
            <Toggle checked={captions} onChange={setCaptions} label="Captions" />
          </div>
        </Sample>
        <Sample name="sm">
          <Toggle checked={small} onChange={setSmall} label="Save as I write" size="sm" />
        </Sample>
        <Sample name="Disabled">
          <Toggle checked={false} onChange={() => {}} label="Offline copy" disabled />
        </Sample>
      </Samples>
      <Usage
        code={`import { Toggle } from '@/design-system';

<Toggle checked={sound} onChange={setSound} label="Sound" />`}
      />
    </>
  );
}
