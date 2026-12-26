import React from 'react';
import BrandLogo from '@/components/ui/BrandLogo';
import Divider from '@/components/ui/Divider';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';

const SIZES = ['sm', 'md', 'lg', 'xl'] as const;
const LABELS = ['none', 'brand'] as const;
const TONES = ['primary', 'accent', 'foreground'] as const;

const PANEL = 'border border-[var(--card-border)] bg-[var(--card-from-bg)] p-5';

export default function LogoSection() {
  return (
    <DemoSection code={`import { BrandLogo } from '@/design-system';

<BrandLogo size="sm" label="none" />
<BrandLogo size="sm" label="brand" />
<BrandLogo size="md" label="none" />
<BrandLogo size="md" label="brand" />
<BrandLogo size="lg" label="none" />
<BrandLogo size="lg" label="brand" />
<BrandLogo size="xl" label="none" />
<BrandLogo size="xl" label="brand" />
<BrandLogo size="xl" label="signature" />`}>
      <div className="space-y-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className={`rounded-2xl sm:p-6 ${PANEL}`}>
            <h2 className="type-ui-body font-semibold mb-2">Shared Identity Primitive</h2>
            <p className="type-ui-body text-muted-foreground">
              The logo component now renders the uploaded mark and full lockup directly, while preserving shared DS sizing and tone behavior.
            </p>
          </div>
          <div className={`rounded-2xl sm:p-6 ${PANEL}`}>
            <h2 className="type-ui-body font-semibold mb-2">Label Strategy</h2>
            <p className="type-ui-body text-muted-foreground">
              Use <code className="font-mono">label=&quot;none&quot;</code> where the mark needs to sit inside compact surfaces. Use <code className="font-mono">label=&quot;brand&quot;</code> where the full logo should carry the placement on its own.
            </p>
          </div>
        </div>
        <div>
          <DemoLabel>All Sizes / Brand And Mark</DemoLabel>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {SIZES.flatMap((size) =>
              LABELS.map((label) => (
                <div key={`${size}-${label}`} className={`rounded-xl ${PANEL}`}>
                  <div className="type-ui-meta font-mono text-muted-foreground">
                    size=&quot;{size}&quot; label=&quot;{label}&quot;
                  </div>
                  <div className="mt-2 type-ui-meta text-muted-foreground">
                    {label === 'none' ? 'Mark only' : 'Brand lockup'}
                  </div>
                  <div className="mt-6 flex min-h-24 items-center">
                    <BrandLogo size={size} tone="primary" label={label} />
                  </div>
                </div>
              )),
            )}
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Signature Variant</DemoLabel>
          <div className={`rounded-xl sm:p-6 ${PANEL}`}>
            <div className="type-ui-meta font-mono text-muted-foreground">size=&quot;xl&quot; label=&quot;signature&quot;</div>
            <div className="mt-2 type-ui-meta text-muted-foreground">Extended authored lockup for personal identity placements.</div>
            <div className="mt-6 flex min-h-24 items-center">
              <BrandLogo size="xl" tone="primary" label="signature" />
            </div>
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Theme-Resolved Tones</DemoLabel>
          <div className="grid gap-3 md:grid-cols-3">
            {TONES.map((tone) => (
              <div key={tone} className={`rounded-xl ${PANEL}`}>
                <div className="type-ui-meta font-mono text-muted-foreground mb-4">tone=&quot;{tone}&quot;</div>
                <BrandLogo size="lg" tone={tone} label="brand" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
