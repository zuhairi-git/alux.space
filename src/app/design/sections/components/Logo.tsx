import React from 'react';
import AluxMark, { AluxWordmark } from '@/components/ui/AluxMark';
import BrandLoader from '@/components/ui/BrandLoader';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function LogoSection() {
  return (
    <>
      <Samples>
        <Sample name="The emblem" note="Four pieces in one colour: the colour of the text around it. Never in the accent, never in a box.">
          <div className="flex items-end gap-10">
            <AluxMark animated={false} sheen={false} className="size-6 fill-current" />
            <AluxMark animated={false} sheen={false} className="size-12 fill-current" />
            <AluxMark animated={false} sheen={false} className="size-24 fill-current" />
          </div>
        </Sample>
        <Sample name="The name" note="In its own letters, which are part of the logo and not a typeface.">
          <AluxWordmark animated={false} className="h-10 fill-current" />
        </Sample>
        <Sample name="While something loads" note="The emblem is the only loading sign of the site. Without motion it stands still.">
          <BrandLoader size="md" />
        </Sample>
      </Samples>
      <Usage
        code={`import AluxMark, { AluxWordmark } from '@/components/ui/AluxMark';
import BrandLoader from '@/components/ui/BrandLoader';

<AluxMark animated={false} sheen={false} className="size-12 fill-current" />
<AluxWordmark animated={false} className="h-10 fill-current" />
<BrandLoader size="md" />`}
      />
    </>
  );
}
