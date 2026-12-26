import React from 'react';
import AnimatedSection from '@/components/AnimatedSection';
import { delaySeconds } from '@/design-system/tokens';
import DemoSection from '../../shared/DemoSection';

export default function AnimationsSection() {
  return (
    <DemoSection code={`import { delaySeconds } from '@/design-system';
import AnimatedSection from '@/components/AnimatedSection';

<AnimatedSection animation="slide-up" delay={delaySeconds.sm}>
  <div>Content slides up on scroll</div>
</AnimatedSection>`}>
      <div className="mb-4 type-ui-body text-muted-foreground">
        Approved reveal patterns: fade-in, slide-up, and slide-down. Use these for content entering the viewport; avoid decorative
        looping background motion outside hero sections.
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {(['fade-in', 'slide-up', 'slide-down'] as const).map((anim, i) => (
          <AnimatedSection key={anim} animation={anim} delay={i * delaySeconds.xs} once={false}>
            <div className="rounded-[var(--radius-lg)] border border-card-border bg-background-secondary p-6 text-center shadow-card">
              <span className="type-ui-body font-mono text-muted-foreground">{anim}</span>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </DemoSection>
  );
}
