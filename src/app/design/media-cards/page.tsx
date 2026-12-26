import React from 'react';
import Heading from '@/components/ui/Heading';
import MediaCardsShowcase from '@/components/ui/cards/MediaCardsShowcase';

export default function MediaCardsShowcasePage() {
  return (
    <div>
      <Heading level={1} size="h3" className="font-bold mb-2">
        Media Cards
      </Heading>
      <p className="type-ui-body text-muted-foreground">
        Showcase of different media card styles following our inclusive design system. These card components are designed
        for images, videos, and rich media content.
      </p>

      <MediaCardsShowcase />
    </div>
  );
}
