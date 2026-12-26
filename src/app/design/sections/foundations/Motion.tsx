import React from 'react';
import { durationSeconds, easing, motionDistance } from '@/design-system/tokens';

export default function MotionSection() {
  return (
    <div className="space-y-4">
      <div className="theme-card-flex rounded-xl p-4">
        <p className="type-ui-body leading-6 text-muted-foreground">
          Motion is intentionally limited: the hero keeps the quantum canvas, count-up feedback stays available for KPI moments,
          and in-page reveal uses AnimatedSection with token-driven fade, slide-up, and slide-down variants only. Background motion
          is removed outside hero/header contexts.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { name: 'ease-out', value: easing.out.css, token: '--ease-out' },
          { name: 'gentle', value: easing.gentle.css, token: '--ease-gentle' },
          { name: 'enter duration', value: `${durationSeconds.slow}s`, token: '--duration-slow' },
          { name: 'reveal offset', value: `${motionDistance.reveal}px`, token: '--motion-reveal-offset' },
        ].map((item) => (
          <div key={item.name} className="theme-card-flex p-4 rounded-xl">
            <span className="mb-1 type-ui-meta font-mono text-muted-foreground">{item.name}</span>
            <span className="type-ui-body font-medium">{item.value}</span>
            <span className="mt-2 type-ui-meta font-mono text-muted-foreground">{item.token}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
