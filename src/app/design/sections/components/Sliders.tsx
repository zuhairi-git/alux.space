'use client';

import React, { useState } from 'react';
import Slider from '@/components/ui/Slider';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function SliderSection() {
  const [plain, setPlain] = useState(40);
  const [large, setLarge] = useState(60);
  const [share, setShare] = useState(25);
  const [hours, setHours] = useState(2.5);

  return (
    <>
      <Samples>
        <Sample name="md" note="The value is always written beside the label.">
          <Slider className="max-w-xl" label="Amount" value={plain} onChange={setPlain} />
        </Sample>
        <Sample name="lg" note="For the values a whole demo depends on.">
          <Slider className="max-w-xl" size="lg" label="Amount" value={large} onChange={setLarge} />
        </Sample>
        <Sample name="With a unit and a hint" note="valueText is what people see and what a screen reader says.">
          <Slider
            className="max-w-xl"
            label="Share of visitors"
            value={share}
            onChange={setShare}
            valueText={`${share}%`}
            helperText="The rest keeps the current version."
          />
        </Sample>
        <Sample name="Its own range and steps">
          <Slider
            className="max-w-xl"
            label="Time saved"
            min={0.5}
            max={8}
            step={0.5}
            value={hours}
            onChange={setHours}
            valueText={`${hours} h`}
            helperText="From half an hour to 8 hours, in half hours."
          />
        </Sample>
        <Sample name="Disabled">
          <Slider className="max-w-xl" label="Amount" value={70} onChange={() => {}} disabled />
        </Sample>
      </Samples>
      <Usage
        title="Code and keyboard"
        code={`import { Slider } from '@/design-system';

// A native range input: arrow keys move one step, Home and End go to the ends.
// On a right-to-left page it runs from the right.
<Slider
  label="Share of visitors"
  value={share}
  onChange={setShare}
  valueText={\`\${share}%\`}
  helperText="The rest keeps the current version."
/>`}
      />
    </>
  );
}
