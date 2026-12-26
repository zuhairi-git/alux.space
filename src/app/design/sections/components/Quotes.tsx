import React from 'react';
import QuoteBlock from '@/components/ui/QuoteBlock';
import { Sample, Samples } from '../../shared/Samples';
import Usage from '../../shared/Usage';

export default function QuotesSection() {
  return (
    <>
      <Samples>
        <Sample name="default" note="Set large. The words that matter have the accent.">
          <QuoteBlock quote="What the person said stands here, with ==the part to remember== in the accent." author="Their name, their role" />
        </Sample>
        <Sample name="simple" note="At lead size, for several quotes on one page.">
          <QuoteBlock variant="simple" quote="A shorter sentence from someone else." author="Their name, their role" />
        </Sample>
        <Sample name="minimal" note="Inside a text, for a sentence that belongs to it.">
          <QuoteBlock variant="minimal" quote="A sentence that belongs to the paragraph around it." author="Their name" />
        </Sample>
      </Samples>
      <Usage
        code={`import { QuoteBlock } from '@/design-system';

<QuoteBlock
  quote="What the person said stands here, with ==the part to remember== in the accent."
  author="Their name, their role"
/>`}
      />
    </>
  );
}
