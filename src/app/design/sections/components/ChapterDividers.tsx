import React from 'react';
import ChapterDivider from '@/components/ui/ChapterDivider';
import DemoSection from '../../shared/DemoSection';

export default function ChapterDividerSection() {
  return (
    <DemoSection code={`import { ChapterDivider } from '@/design-system';

<ChapterDivider title="Getting Started" number={1} />
<ChapterDivider title="Architecture" icon="architecture" />`}>
      <div className="space-y-6">
        <ChapterDivider title="Getting Started" number={1} />
        <p className="type-ui-body text-muted-foreground ps-4">Section content would go here...</p>
        <ChapterDivider title="Architecture" icon="architecture" />
        <p className="type-ui-body text-muted-foreground ps-4">More content...</p>
      </div>
    </DemoSection>
  );
}
