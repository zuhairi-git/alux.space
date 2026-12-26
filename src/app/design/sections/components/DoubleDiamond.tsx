import React from 'react';
import Icon from '@/components/ui/Icon';
import DemoSection from '../../shared/DemoSection';

/** The colours each phase starts from: its card tint, and the two ends of its icon. */
const PHASES = [
  {
    title: 'Discover',
    icon: 'search',
    body: 'Research user needs, accessibility challenges, and current limitations in design systems.',
    tint: 'var(--primary) 12%',
    iconColors: 'var(--primary) 0%, var(--primary-500) 100%',
  },
  {
    title: 'Define',
    icon: 'target',
    body: 'Synthesize insights into clear accessibility requirements and design principles.',
    tint: 'var(--gradient-start) 14%',
    iconColors: 'var(--gradient-start) 0%, var(--gradient-mid) 100%',
  },
  {
    title: 'Develop',
    icon: 'build',
    body: 'Create accessible components, test with users, and iterate based on feedback.',
    tint: 'var(--gradient-mid) 14%',
    iconColors: 'var(--gradient-mid) 0%, var(--gradient-end) 100%',
  },
  {
    title: 'Deliver',
    icon: 'rocket_launch',
    body: 'Launch the design system with documentation, training, and handoff support.',
    tint: 'var(--gradient-end) 14%',
    iconColors: 'var(--gradient-end) 0%, var(--primary) 100%',
  },
];

const cardSurface = (tint: string) =>
  `linear-gradient(180deg, color-mix(in srgb, ${tint}, var(--card-from-bg)) 0%, color-mix(in srgb, var(--card-from-bg) 92%, transparent) 100%)`;

export default function DoubleDiamondSection() {
  return (
    <DemoSection code={`const phases = [
  { title: 'Discover', icon: 'search' },
  { title: 'Define', icon: 'target' },
  { title: 'Develop', icon: 'build' },
  { title: 'Deliver', icon: 'rocket_launch' },
];

<div className="rounded-[1.75rem] border border-[var(--card-border)] bg-[var(--background)]/30 p-5">
  {phases.map((phase) => (
    <article key={phase.title} className="rounded-2xl border border-[var(--card-border)]">
      <Icon name={phase.icon} size="lg" />
    </article>
  ))}
</div>`}>
      <div className="rounded-[1.75rem] border border-[var(--card-border)] bg-[var(--background)]/30 p-5">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border bg-[var(--card-from-bg)] border-[var(--card-border)]">
            <span className="type-ui-meta font-medium text-primary">Problem Discovery</span>
            <div className="w-px h-4 bg-[var(--card-border)]" />
            <span className="type-ui-meta font-medium text-primary">Solution Creation</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5">
          {PHASES.map((phase, index) => (
            <article
              key={phase.title}
              className="group relative rounded-2xl border border-[var(--card-border)] p-5 transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundImage: cardSurface(phase.tint) }}
            >
              <div className={`mb-4 ${index % 2 === 0 ? 'text-start' : 'text-end'}`}>
                <div
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full shadow-lg"
                  style={{ backgroundImage: `linear-gradient(135deg, ${phase.iconColors})` }}
                >
                  <Icon name={phase.icon} size="lg" className="text-on-dark" />
                </div>
              </div>
              <h2 className="type-ui-heading font-bold mb-2 text-foreground">{phase.title}</h2>
              <p className="type-ui-body leading-relaxed text-foreground">{phase.body}</p>
              {index < PHASES.length - 1 ? (
                <div className="hidden lg:block absolute -end-3 top-1/2 -translate-y-1/2 w-5 h-0.5 bg-gradient-to-r from-[var(--primary)] to-transparent opacity-30">
                  <div className="absolute end-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--primary)]" />
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </DemoSection>
  );
}
