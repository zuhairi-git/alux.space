import React from 'react';
import Card from '@/components/ui/cards/Card';
import CardContent from '@/components/ui/cards/CardContent';
import SurfaceCard from '@/components/ui/cards/SurfaceCard';
import DemoSection from '../../shared/DemoSection';

export default function CardsSurfaceSection() {
  return (
    <DemoSection code={`import { Card, SurfaceCard, CardContent } from '@/design-system';
// DS shell — elevation levels: flat | raised (default) | floating

<Card elevation="raised">
  <p className="p-4">Standard raised card</p>
</Card>

<Card elevation="floating" glow="primary">
  <p className="p-4">Floating card with primary glow</p>
</Card>

// SurfaceCard — motion wrapper with theme variants
import { SurfaceCard } from '@/design-system';
<SurfaceCard variant="primary">...</SurfaceCard>`}>
      <div className="space-y-6">
        <div>
          <h2 className="type-ui-meta font-mono text-muted-foreground mb-3">Card (DS shell) — elevation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(['flat', 'raised', 'floating'] as const).map(elevation => (
              <Card key={elevation} elevation={elevation} glow="primary">
                <div className="p-4">
                  <p className="type-ui-body font-semibold mb-1">{elevation}</p>
                  <p className="type-ui-meta text-muted-foreground">elevation=&quot;{elevation}&quot;</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h2 className="type-ui-meta font-mono text-muted-foreground mb-3">SurfaceCard — variant colours</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(['primary', 'secondary', 'tertiary', 'muted'] as const).map(variant => (
              <SurfaceCard key={variant} variant={variant}>
                <CardContent title={variant} subtitle="Card variant">
                  <p className="type-ui-body text-muted-foreground">
                    variant=&quot;{variant}&quot;
                  </p>
                </CardContent>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
