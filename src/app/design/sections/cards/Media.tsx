import React from 'react';
import MediaCard from '@/components/ui/cards/MediaCard';
import DemoSection from '../../shared/DemoSection';

export default function CardsMediaSection() {
  return (
    <div className="space-y-4">
      <p className="type-ui-body text-muted-foreground">
        Image-first cards with three layout variants. Use the same source that powers the Sharpened by the Machine blog entry to verify the crop stays full-bleed across card layouts.
      </p>
      <DemoSection code={`import { MediaCard } from '@/design-system';

<MediaCard
  variant="basic"
  title="Sharpened by the Machine"
  description="Human-vs-machine framing image used in the live blog article."
  imagePath="/images/blog/AI/female-ai.jpg"
  tags={['AI', 'Editorial']}
/>
// variant="overlay"  — text overlaid on image
// variant="horizontal" — image left, content right`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(['basic', 'overlay', 'horizontal'] as const).map(v => (
            <MediaCard
              key={v}
              variant={v}
              title="Sharpened by the Machine"
              description="Shared image framing for the editorial card variants."
              imagePath="/images/blog/AI/female-ai.jpg"
              tags={['AI', v === 'overlay' ? 'Overlay' : v === 'horizontal' ? 'Horizontal' : 'Standard']}
            />
          ))}
        </div>
      </DemoSection>
    </div>
  );
}
