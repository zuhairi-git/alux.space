import React from 'react';
import QuoteBlock from '@/components/ui/QuoteBlock';
import DemoSection from '../../shared/DemoSection';

export default function QuotesSection() {
  return (
    <DemoSection code={`import { QuoteBlock } from '@/design-system';

<QuoteBlock
  quote="Design is thinking made visual."
  author="Saul Bass"
  variant="default"
/>`}>
      <div className="space-y-4">
        <QuoteBlock quote="Design is thinking made visual." author="Saul Bass" variant="default" />
        <QuoteBlock quote="Good design is obvious. Great design is transparent." author="Joe Sparano" variant="simple" />
        <QuoteBlock quote="Simplicity is the ultimate sophistication." author="Leonardo da Vinci" variant="minimal" />
      </div>
    </DemoSection>
  );
}
