import React from 'react';
import QuoteBlock from '@/components/ui/QuoteBlock';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function QuotesSection() {
  return (
    <>
      <Samples>
        <Sample name="default" note="Large, under a thick line. The words that matter are marked.">
          <QuoteBlock quote="What the person said stands here, with ==the part to remember== marked." author="Their name, their role" />
        </Sample>
        <Sample name="simple" note="At lead size, for several quotes on one page.">
          <QuoteBlock variant="simple" quote="A shorter sentence from someone else." author="Their name, their role" />
        </Sample>
        <Sample name="minimal" note="Without the line, inside a text.">
          <QuoteBlock variant="minimal" quote="A sentence that belongs to the paragraph around it." author="Their name" />
        </Sample>
      </Samples>
      <Usage
        code={`import { QuoteBlock } from '@/design-system';

<QuoteBlock
  quote="What the person said stands here, with ==the part to remember== marked."
  author="Their name, their role"
/>`}
      />
    </>
  );
}
