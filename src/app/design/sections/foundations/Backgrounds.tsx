import React from 'react';
import SectionAccents from '@/components/SectionAccents';

const SURFACES = [
  {
    label: 'Page Background',
    cssVar: '--background',
    description: 'Base page background. Warm paper in Light, near-black in Dark, void-purple in Colorful.',
    usage: 'bg-[var(--background)]',
  },
  {
    label: 'Card Surface (from)',
    cssVar: '--card-from-bg',
    description: 'Starting stop of card/surface gradients.',
    usage: 'from-[var(--card-from-bg)]',
  },
  {
    label: 'Card Surface (to)',
    cssVar: '--card-to-bg',
    description: 'Ending stop of card/surface gradients.',
    usage: 'to-[var(--card-to-bg)]',
  },
  {
    label: 'Nav Background',
    cssVar: '--nav-bg',
    description: 'Navigation bar / header backdrop.',
    usage: 'bg-[var(--nav-bg)]',
  },
  {
    label: 'Section Alt',
    cssVar: '--section-alt',
    description: 'Alternate section background — used on About, second content sections, etc.',
    usage: 'bg-ds-section-alt',
  },
  {
    label: 'Section Alt 2',
    cssVar: '--section-alt-2',
    description: 'Second alternate — creates visual rhythm between page content sections.',
    usage: 'bg-ds-section-alt-2',
  },
];

const SECTIONS = [
  { cssVar: '--background', label: 'Base page background', token: '--background', desc: 'Between alternating sections — the default surface.' },
  { cssVar: '--section-alt', label: 'First alternate section', token: '--section-alt · bg-ds-section-alt', desc: 'Used for About, Podcast, prominent content sections.' },
  { cssVar: '--background', label: 'Base (repeat)', token: '--background', desc: 'Alternating rhythm continues.' },
  { cssVar: '--section-alt-2', label: 'Second alternate section', token: '--section-alt-2 · bg-ds-section-alt-2', desc: 'Used for Testimonials, closing sections.' },
];

const HEADING = 'type-ui-body font-medium text-muted-foreground mb-4';

export default function BackgroundsSection() {
  return (
    <div className="space-y-10">
      <div>
        <h2 className={HEADING}>Semantic Background Tokens</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SURFACES.map((bg) => (
            <div key={bg.cssVar} className="space-y-2">
              <div
                className="w-full h-20 rounded-xl border border-[var(--card-border)]"
                style={{ background: `var(${bg.cssVar})` }}
              />
              <div className="type-ui-body font-semibold">{bg.label}</div>
              <div className="type-ui-meta font-mono text-primary mt-0.5">{bg.cssVar}</div>
              <div className="type-ui-meta text-muted-foreground leading-snug">{bg.description}</div>
              <div className="type-ui-meta font-mono text-muted-foreground truncate">{bg.usage}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className={HEADING}>Card Gradient Preview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div
            className="h-24 rounded-xl border border-[var(--card-border)]"
            style={{ background: 'linear-gradient(135deg, var(--card-from-bg), var(--card-to-bg))' }}
          />
          <div className="col-span-2 space-y-1">
            <div className="type-ui-body font-semibold">Card Gradient</div>
            <div className="type-ui-meta font-mono text-primary">
              from-[var(--card-from-bg)] to-[var(--card-to-bg)]
            </div>
            <div className="type-ui-meta text-muted-foreground mt-1">
              Applied via <span className="font-mono">bg-gradient-to-br</span> on all card surfaces — adapts across all three themes.
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className={HEADING}>Case Study Canvas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-[1.2fr_1fr] gap-4 items-start">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--card-border)] bg-[var(--background)] p-5">
            <div className="absolute inset-0 bg-[linear-gradient(var(--grid-line-color)_1px,transparent_1px),linear-gradient(90deg,var(--grid-line-color)_1px,transparent_1px)] bg-[size:48px_48px] opacity-80" />
            <div className="relative grid gap-4 sm:grid-cols-2">
              {['Problem framing', 'Trust layer'].map((label) => (
                <div key={label} className="rounded-2xl border border-[var(--card-border)] bg-gradient-to-br from-[var(--card-from-bg)] to-[var(--card-to-bg)] p-4 shadow-card">
                  <div className="mb-3 h-[2px] rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--gradient-mid)]" />
                  <p className="type-ui-body font-semibold">{label}</p>
                  <p className="mt-2 type-ui-meta text-muted-foreground">Use the grid token canvas and card surfaces only. Decorative blur orbs stay out of case-study backgrounds.</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <div className="type-ui-body font-semibold">Grid-only case study surface</div>
            <div className="type-ui-meta font-mono text-primary">--background · --grid-line-color · --card-from-bg · --card-to-bg · --card-border</div>
            <div className="type-ui-meta text-muted-foreground mt-1">Portfolio canvases like Market Intelligence should rely on tokenized grid structure and card gradients rather than decorative glow or blur backgrounds.</div>
          </div>
        </div>
      </div>

      <div>
        <h2 className={HEADING}>Nav Background Preview</h2>
        <div
          className="w-full h-14 rounded-xl border border-[var(--nav-border)] flex items-center px-5 gap-3"
          style={{ background: 'var(--nav-bg)' }}
        >
          <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
          <div className="type-ui-body font-medium text-muted-foreground">
            Navigation surface —{' '}
            <span className="font-mono text-primary type-ui-meta">var(--nav-bg)</span>
          </div>
        </div>
      </div>

      <div>
        <h2 className={HEADING}>Section Background Preview</h2>
        <p className="type-ui-meta text-muted-foreground mb-4">Alternating section backgrounds with the shared <code className="font-mono text-primary">SectionAccents</code> decoration layer.</p>
        <div className="rounded-xl overflow-hidden border border-[var(--card-border)] divide-y divide-[var(--card-border)]">
          {SECTIONS.map(({ cssVar, label, token, desc }) => (
            <div key={label} className="relative overflow-hidden px-6 py-8" style={{ background: `var(${cssVar})` }}>
              <SectionAccents />
              <div className="relative z-10">
                <div className="type-ui-meta font-mono text-primary mb-1">{token}</div>
                <div className="type-ui-body font-semibold mb-1">{label}</div>
                <div className="type-ui-meta text-muted-foreground">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className={HEADING}>SectionAccents Component</h2>
        <p className="type-ui-meta text-muted-foreground mb-4">
          Drop <code className="font-mono text-primary">{'<SectionAccents />'}</code> as the first child of any{' '}
          <code className="font-mono text-primary">relative overflow-hidden</code> section. It renders tiny
          scattered shapes — dots, rings, diamonds, squares, crosses — using design tokens exclusively.
        </p>
        <div className="relative h-36 rounded-xl overflow-hidden border border-[var(--card-border)] bg-[var(--section-alt)]">
          <SectionAccents />
          <div className="relative z-10 flex items-center justify-center h-full">
            <code className="type-ui-meta font-mono text-muted-foreground bg-[var(--card-from-bg)] px-3 py-1.5 rounded-lg border border-[var(--card-border)]">
              {'<SectionAccents />'}
            </code>
          </div>
        </div>
        <div className="mt-3 type-ui-meta font-mono text-muted-foreground">
          import SectionAccents from &apos;@/components/SectionAccents&apos;
        </div>
      </div>
    </div>
  );
}
