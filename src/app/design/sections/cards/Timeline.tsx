'use client';

import React from 'react';
import TimelineCard from '@/components/ui/cards/TimelineCard';
import { IconSurface } from '@/components/ui/Icon';
import { useTheme } from '@/context/ThemeContext';
import DemoSection from '../../shared/DemoSection';

const PHASES = [
  {
    step: '01',
    title: 'Concept',
    icon: 'lightbulb',
    body: 'Frame the player fantasy, audience, and launch strategy before writing production requirements.',
  },
  {
    step: '02',
    title: 'Prototype',
    icon: 'science',
    body: 'Validate the core loop with fast feedback and surface the interaction risks early.',
  },
  {
    step: '03',
    title: 'Launch',
    icon: 'rocket_launch',
    body: 'Carry the same marker treatment into rollout planning, KPI tracking, and live-ops checkpoints.',
  },
] as const;

const RAIL = {
  backgroundImage:
    'linear-gradient(to bottom, color-mix(in srgb, var(--primary) 30%, transparent) 0%, color-mix(in srgb, var(--primary) 14%, transparent) 72%, transparent 100%)',
} satisfies React.CSSProperties;

function StepNumber({ step }: { step: string }) {
  return (
    <span className="rounded-full border border-[color:color-mix(in_srgb,var(--primary)_20%,var(--card-border))] bg-[color:color-mix(in_srgb,var(--primary)_9%,transparent)] px-2 py-0.5 type-ui-meta font-semibold uppercase tracking-[0.18em] text-primary">
      {step}
    </span>
  );
}

export default function CardsTimelineSection() {
  const { theme } = useTheme();
  return (
    <div className="space-y-6">
      <p className="type-ui-body text-muted-foreground">
        Animated entry cards with floating particles and phase markers. The same tokenized surface treatment now anchors the Game Strategy timeline as well.
      </p>
      <DemoSection code={`import { TimelineCard } from '@/design-system';

<TimelineCard
  theme="${theme}"
  iconName="rocket_launch"
  title="Product Designer"
  date="2023 — Present"
  location="Helsinki, Finland"
  description="Product vision and design system ownership."
/>`}>
        <div className="max-w-xs mx-auto">
          <TimelineCard
            theme={theme}
            iconName="rocket_launch"
            title="Product Designer"
            date="2023 — Present"
            location="Helsinki, Finland"
            description="Product vision, design system ownership, and developer handoff."
          />
        </div>
      </DemoSection>

      <DemoSection code={`const phases = [
  { step: '01', title: 'Concept', icon: 'lightbulb' },
  { step: '02', title: 'Prototype', icon: 'science' },
  { step: '03', title: 'Launch', icon: 'rocket_launch' },
];

<div className="relative">
  {phases.map((phase) => (
    <article key={phase.step} className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-from-bg)]">
      <IconSurface name={phase.icon} surfaceSize="md" surfaceTone="primary" />
    </article>
  ))}
</div>`}>
        <div className="rounded-[1.75rem] border border-[var(--card-border)] bg-[var(--card-from-bg)] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="type-ui-body font-semibold">Phase Timeline</h2>
            <p className="mt-1 type-ui-body text-muted-foreground">
              Use IconSurface markers to keep roadmap and milestone timelines aligned with the rest of the DS.
            </p>
          </div>
          <div className="relative">
            <div className="absolute start-6 top-0 bottom-0 hidden w-px md:block" style={RAIL} />
            <div className="space-y-4">
              {PHASES.map((phase) => (
                <article key={phase.step} className="relative rounded-2xl border border-[var(--card-border)] bg-[var(--background)]/55 p-5 md:ms-16">
                  <div className="absolute -start-[4.9rem] top-4 hidden md:flex flex-col items-center gap-2">
                    <IconSurface
                      name={phase.icon}
                      surfaceSize="md"
                      surfaceTone="primary"
                      className="shadow-[0_18px_34px_-24px_color-mix(in_srgb,var(--primary)_70%,transparent)]"
                    />
                    <StepNumber step={phase.step} />
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="md:hidden flex items-center gap-2 pt-0.5">
                      <IconSurface
                        name={phase.icon}
                        surfaceSize="sm"
                        surfaceTone="primary"
                        className="shadow-[0_16px_28px_-24px_color-mix(in_srgb,var(--primary)_70%,transparent)]"
                      />
                      <StepNumber step={phase.step} />
                    </div>
                    <div>
                      <h3 className="type-ui-heading text-foreground">{phase.title}</h3>
                      <p className="mt-2 type-ui-body leading-relaxed text-muted-foreground">{phase.body}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </DemoSection>
    </div>
  );
}
