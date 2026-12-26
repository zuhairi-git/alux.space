import React from 'react';
import CopyButton from '../../shared/CopyButton';

const SIZES = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'];

const WEIGHTS = [
  { label: 'Normal (400)', weight: 'var(--font-normal)' },
  { label: 'Medium (500)', weight: 'var(--font-medium)' },
  { label: 'Semibold (600)', weight: 'var(--font-semibold)' },
  { label: 'Bold (700)', weight: 'var(--font-bold)' },
];

const LINE_HEIGHTS = [
  { label: 'tight (1.25)', value: 'var(--leading-tight)' },
  { label: 'snug (1.375)', value: 'var(--leading-snug)' },
  { label: 'normal (1.5)', value: 'var(--leading-normal)' },
  { label: 'relaxed (1.625)', value: 'var(--leading-relaxed)' },
];

const HEADING = 'type-ui-body font-medium mb-3 text-muted-foreground';

export default function TypographySection() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className={HEADING}>Type Scale</h2>
        <div className="space-y-3">
          {SIZES.map((size) => (
            <CopyButton
              key={size}
              text={`--font-size-${size}`}
              className="flex items-baseline gap-4 text-start max-sm:min-h-11"
            >
              <span className="w-12 shrink-0 text-end type-ui-meta text-muted-foreground font-mono">{size}</span>
              <span style={{ fontSize: `var(--font-size-${size})` }}>The quick brown fox</span>
            </CopyButton>
          ))}
        </div>
      </div>

      <div>
        <h2 className={HEADING}>Font Weights</h2>
        <div className="space-y-2">
          {WEIGHTS.map((item) => (
            <div key={item.label} className="flex items-baseline gap-4">
              <span className="w-28 shrink-0 text-end type-ui-meta text-muted-foreground font-mono">{item.label}</span>
              <span className="type-lead" style={{ fontWeight: item.weight }}>
                The quick brown fox jumps over the lazy dog
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className={HEADING}>Line Heights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LINE_HEIGHTS.map((item) => (
            <div key={item.label} className="theme-card-flex p-4 rounded-lg">
              <span className="type-ui-meta font-mono text-muted-foreground block mb-2">{item.label}</span>
              <p className="type-ui-body" style={{ lineHeight: item.value }}>
                The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. How vexingly quick
                daft zebras jump.
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
