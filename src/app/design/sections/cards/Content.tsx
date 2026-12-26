import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { DOMAIN_CARDS, SKILLS, STATS } from './content-samples';

const HEADING = 'type-ui-meta font-mono text-muted-foreground mb-3';
const CARD =
  'group relative overflow-hidden p-6 border bg-[var(--card-from-bg)] border-[var(--card-border)] hover:border-primary/40 transition-colors duration-300';

/** The tint and the line that a card shows under the pointer. */
function HoverAccent() {
  return (
    <span aria-hidden="true" className="pointer-events-none">
      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-primary/5" />
      <span className="absolute bottom-0 start-[15%] end-[15%] h-px scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-300 bg-primary" />
    </span>
  );
}

function StatCards() {
  return (
    <div>
      <h2 className={HEADING}>Stat Cards — years of experience with hover accent line</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {STATS.map((item) => (
          <div key={item.title} className={`${CARD} rounded-2xl`}>
            <HoverAccent />
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 bg-primary/20">
              <Icon name={item.icon} size="lg" className="text-[var(--accent-text)]" />
            </div>
            <div className="type-metric bg-gradient-to-r bg-clip-text text-transparent from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] mb-2">
              {item.years}
              <span className="type-ui-body ms-1 text-muted-foreground">yrs</span>
            </div>
            <div className="type-ui-body font-semibold leading-tight text-foreground">{item.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillCards() {
  return (
    <div>
      <h2 className={HEADING}>Skill Cards — feature grid with icon badge and hover accent</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SKILLS.map((item) => (
          <div key={item.title} className={`${CARD} rounded-xl`}>
            <HoverAccent />
            <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
              <Icon name={item.icon} size="lg" className="text-[var(--accent-text)]" />
            </div>
            <h3 className="type-ui-heading mb-1 text-foreground">{item.title}</h3>
            <p className="type-ui-meta leading-relaxed text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DomainCards() {
  return (
    <div>
      <h2 className={HEADING}>
        Page-Specific Domain Cards — rich localized schemas from{' '}
        <code className="bg-foreground/8 px-1 rounded">@/design-system</code>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {DOMAIN_CARDS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="theme-card-flex p-5 rounded-xl transition-colors group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            <Icon name={item.icon} size="lg" className="text-primary mb-3 block" />
            <h3 className="font-semibold type-ui-body font-mono mb-1">{item.label}</h3>
            <p className="type-ui-meta text-muted-foreground leading-relaxed mb-3">{item.desc}</p>
            <code className="type-ui-meta px-1.5 py-0.5 rounded bg-foreground/8 font-mono block wrap-anywhere text-muted-foreground mb-1">
              {`import { ${item.label} } from '@/design-system';`}
            </code>
            <code className="type-ui-meta px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono block wrap-anywhere">
              {item.prop}
            </code>
            <span className="type-ui-meta text-primary mt-auto pt-3 flex items-center gap-1">
              View live examples <Icon name="arrow_forward" size="xs" className="rtl:-scale-x-100" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function CardsContentSection() {
  return (
    <div className="space-y-10">
      <StatCards />
      <SkillCards />
      <DomainCards />
    </div>
  );
}
