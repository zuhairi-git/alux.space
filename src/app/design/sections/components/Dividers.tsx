import React from 'react';
import Divider from '@/components/ui/Divider';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function DividersSection() {
  return (
    <>
      <Samples>
        <Sample name="Horizontal" note="Between two parts that are not rows of a list.">
          <Divider />
        </Sample>
        <Sample name="With a label" note="When the second part needs a word.">
          <Divider label="Or write to me" />
        </Sample>
        <Sample name="Vertical" note="Between short things on one line.">
          <div className="type-body flex h-10 items-center gap-4">
            <span>English</span>
            <Divider orientation="vertical" />
            <span>Suomi</span>
            <Divider orientation="vertical" />
            <span lang="ar">العربية</span>
          </div>
        </Sample>
      </Samples>
      <Usage
        code={`import { Divider } from '@/design-system';

<Divider />
<Divider label="Or write to me" />
<div className="flex h-10 items-center gap-4">
  <span>English</span>
  <Divider orientation="vertical" />
  <span>Suomi</span>
</div>

// Between the rows of a list, use ruled-list instead.`}
      />
    </>
  );
}
