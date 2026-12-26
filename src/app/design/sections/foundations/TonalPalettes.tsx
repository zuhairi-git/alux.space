import React from 'react';
import UsageCode from '../../shared/UsageCode';
import { TONES, tonalRoles } from './tonal-roles';

function PaletteStrip({ role, label, description }: { role: string; label: string; description: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2 flex-wrap">
        <h2 className="type-ui-body font-semibold">{label}</h2>
        <span className="type-ui-meta text-muted-foreground">{description}</span>
      </div>
      <div className="flex rounded-xl overflow-hidden border border-[var(--card-border)] h-16">
        {TONES.map((tone) => (
          <div
            key={tone}
            className={`flex-1 relative hover:z-10 group flex items-end justify-center pb-1 ${tone <= 50 ? 'text-white' : 'text-black'}`}
            style={{ backgroundColor: `var(--palette-${role}-${tone})` }}
          >
            <span className="type-ui-meta font-mono leading-none select-none">{tone}</span>
            {tone === 40 && (
              <span className="absolute top-1 inset-x-0 text-center type-ui-meta font-bold uppercase leading-none select-none max-sm:hidden">
                default
              </span>
            )}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span
                className={`whitespace-nowrap type-ui-meta font-mono px-1 py-0.5 rounded ${
                  tone <= 50 ? 'bg-black/80' : 'bg-white/90'
                }`}
              >
                --palette-{role}-{tone}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="type-ui-meta font-mono text-primary">
        --palette-{role}-40 (per-theme overridden in tokens.css)
      </p>
    </div>
  );
}

/** A tone number beside a small sample of it. */
function ToneCell({ role, tone }: { role: string; tone: number }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="w-3 h-3 rounded-sm border border-[var(--card-border)] inline-block"
        style={{ background: `var(--palette-${role}-${tone})` }}
      />
      {tone}
    </span>
  );
}

export default function TonalPalettesSection() {
  return (
    <div className="space-y-8">
      <div className="theme-card-flex p-5 rounded-xl">
        <p className="type-ui-body text-muted-foreground leading-relaxed">
          Material Design 3-compatible tonal palettes sourced from{' '}
          <span className="font-semibold text-foreground">Figma — Design System Ali</span> (node 1307-2340). Each palette
          has <strong className="text-foreground">13 tone steps</strong> from 0 (black) to 100 (white).{' '}
          <span className="font-medium text-primary">Tone 40</span> is the light-theme interactive default;{' '}
          <span className="font-medium text-primary">tone 80</span> is the dark-theme default. Per-theme
          overrides in <code className="type-ui-meta font-mono">tokens.css</code> remap the primary role to each
          theme&apos;s own colour family (indigo / emerald / violet).
        </p>
      </div>

      <div className="space-y-6">
        {tonalRoles.map((role) => (
          <PaletteStrip key={role.name} role={role.name} label={role.label} description={role.description} />
        ))}
      </div>

      <UsageCode
        title="Token usage examples"
        code={`/* Primary — light theme interactive default */
var(--palette-primary-40)

/* Error — on-dark background (high contrast) */
var(--palette-error-80)

/* Neutral — light surface tint */
var(--palette-neutral-90)

/* Secondary — muted border */
var(--palette-secondary-70)`}
      />

      <div>
        <h2 className="type-ui-body font-medium text-muted-foreground mb-3">Role Reference</h2>
        <div className="overflow-x-auto">
          <table className="w-full type-ui-body text-start">
            <thead>
              <tr className="border-b border-[var(--card-border)]">
                <th className="py-1.5 pe-4 text-start font-medium">Role</th>
                <th className="py-1.5 pe-4 text-start font-medium">Token prefix</th>
                <th className="py-1.5 pe-4 text-start font-medium">Light default (tone)</th>
                <th className="py-1.5 text-start font-medium">Dark default (tone)</th>
              </tr>
            </thead>
            <tbody>
              {tonalRoles.map((role) => (
                <tr key={role.name} className="border-b border-[var(--card-border)]/60">
                  <td className="py-1.5 pe-4 font-medium">{role.label}</td>
                  <td className="py-1.5 pe-4 font-mono type-ui-meta text-primary">
                    --palette-{role.name}-{'{tone}'}
                  </td>
                  <td className="py-1.5 pe-4 type-ui-meta">
                    <ToneCell role={role.name} tone={40} />
                  </td>
                  <td className="py-1.5 type-ui-meta">
                    <ToneCell role={role.name} tone={80} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
