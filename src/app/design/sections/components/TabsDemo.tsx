import React from 'react';
import Tabs from '@/components/ui/Tabs';
import DemoSection from '../../shared/DemoSection';

export default function TabsSection() {
  return (
    <DemoSection code={`import { Tabs } from '@/design-system';

<Tabs tabs={[
  { key: 'overview', label: 'Overview', content: <p>Overview content</p> },
  { key: 'specs', label: 'Specs', content: <p>Specs content</p> },
  { key: 'reviews', label: 'Reviews', content: <p>Reviews content</p> },
]} />`}>
      <Tabs tabs={[
        { key: 'overview', label: 'Overview', content: <p className="type-ui-body text-muted-foreground">Overview tab content. Navigate between tabs using arrow keys.</p> },
        { key: 'features', label: 'Features', content: <p className="type-ui-body text-muted-foreground">Features tab content with full keyboard support (Arrow Left/Right, Home, End).</p> },
        { key: 'pricing', label: 'Pricing', content: <p className="type-ui-body text-muted-foreground">Pricing tab content. Each tab panel is properly associated with its tab via ARIA attributes.</p> },
      ]} />
    </DemoSection>
  );
}
