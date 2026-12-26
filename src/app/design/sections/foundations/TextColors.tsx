import React from 'react';
import UsageCode from '../../shared/UsageCode';
import { textColorTokens } from './text-color-tokens';

type TextColorToken = (typeof textColorTokens)[number];

/** The text on the background it is meant for. A see-through background gets a dark stand-in for the picture. */
function sampleStyle({ token, bgToken, onPicture }: TextColorToken): React.CSSProperties {
  const background = `var(${bgToken})`;
  return {
    color: `var(${token})`,
    background: onPicture ? `linear-gradient(${background}, ${background}), var(--color-gray-700)` : background,
  };
}

const HEAD_CELL = 'text-start py-3 px-4 font-medium type-ui-meta uppercase tracking-wider text-muted-foreground';

export default function TextColorsSection() {
  return (
    <div className="space-y-10">
      <div className="p-4 rounded-xl border border-[var(--card-border)] bg-[var(--card-from-bg)] type-ui-body text-muted-foreground leading-relaxed">
        Semantic text-colour tokens — use these instead of raw hex or opacity hacks. Three token families:{' '}
        <strong className="text-foreground">on-surface</strong> (foreground, muted, accent),{' '}
        <strong className="text-foreground">on-coloured</strong> (on-primary, on-dark), and{' '}
        <strong className="text-foreground">low-emphasis</strong> (subtle). All resolve correctly across all three
        themes.
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--card-border)]">
        <table className="w-full type-ui-body border-collapse">
          <thead>
            <tr className="border-b border-[var(--card-border)] bg-[var(--card-from-bg)]">
              <th className={`${HEAD_CELL} w-44`}>Preview</th>
              <th className={HEAD_CELL}>Token</th>
              <th className={`${HEAD_CELL} hidden md:table-cell`}>Tailwind utility</th>
              <th className={`${HEAD_CELL} hidden lg:table-cell`}>Usage</th>
            </tr>
          </thead>
          <tbody>
            {textColorTokens.map((item) => (
              <tr
                key={item.token}
                className="border-t border-[var(--card-border)] hover:bg-[var(--row-hover-bg)] transition-colors"
              >
                <td className="py-3 px-4">
                  <div
                    className="flex items-center min-h-10 rounded-lg border border-[var(--card-border)] px-3 py-2 type-ui-meta font-medium leading-snug"
                    style={sampleStyle(item)}
                  >
                    {item.sample.split(' · ')[0]}
                  </div>
                </td>
                <td className="py-3 px-4 space-y-0.5">
                  <code className="type-ui-meta font-mono text-primary block">{item.token}</code>
                  <span className="type-ui-meta block">{item.label}</span>
                  <span className="type-ui-meta text-muted-foreground block">bg: {item.bgLabel}</span>
                </td>
                <td className="py-3 px-4 hidden md:table-cell">
                  <code className="type-ui-meta font-mono text-muted-foreground">{item.tailwind}</code>
                </td>
                <td className="py-3 px-4 hidden lg:table-cell">
                  <span className="type-ui-meta text-muted-foreground leading-relaxed">{item.description}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h2 className="type-ui-body font-medium text-muted-foreground mb-4">
          Live Preview — text on intended background
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {textColorTokens.map((item) => (
            <div key={item.token} className="rounded-xl border border-[var(--card-border)] overflow-hidden">
              <div className="px-4 py-5 type-ui-body font-medium leading-relaxed" style={sampleStyle(item)}>
                {item.sample}
              </div>
              <div className="px-4 py-3 space-y-0.5 bg-[var(--card-from-bg)] border-t border-[var(--card-border)]">
                <code className="type-ui-meta font-mono text-primary block">{item.token}</code>
                <span className="type-ui-meta text-muted-foreground font-mono block">{item.tailwind}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <UsageCode
        title="Usage examples"
        code={`/* CSS / inline styles */
color: var(--foreground);           /* body text */
color: var(--muted-foreground);     /* secondary text */
color: var(--text-on-primary);      /* text on primary-bg buttons */
color: var(--text-on-dark);         /* text on dark/gradient surfaces */
color: var(--text-subtle);          /* decorative hint text */

/* Tailwind utilities */
className="text-foreground"          /* body text */
className="text-muted-foreground"    /* secondary text */
className="text-on-primary"          /* text on primary bg */
className="text-on-dark"             /* text on dark bg */
className="text-ds-text-subtle"      /* decorative hint */
className="text-accent"              /* accent text */
className="text-accent-2"            /* second accent */`}
      />
    </div>
  );
}
