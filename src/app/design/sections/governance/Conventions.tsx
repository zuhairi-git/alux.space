import React from 'react';

export default function ConventionsSection() {
  return (
    <div className="space-y-6">
      <div className="theme-card-flex p-5 rounded-xl space-y-4">
        <h2 className="type-ui-body font-semibold">Token Usage Rules</h2>
        <div className="overflow-x-auto">
          <table className="w-full type-ui-body">
            <thead>
              <tr className="border-b border-[var(--card-border)]">
                <th className="py-1.5 pe-4 text-start font-medium">Context</th>
                <th className="py-1.5 pe-4 text-start font-medium">Use</th>
                <th className="py-1.5 text-start font-medium">Avoid</th>
              </tr>
            </thead>
            <tbody className="font-mono type-ui-meta">
              {/* eslint-disable design-system/no-hardcoded-colors -- example content showing what to avoid */}
              {[
                ['CSS / Tailwind', 'var(--primary), bg-primary', '#3b82f6, bg-[#3b82f6]'],
                ['Inline styles', 'var(--space-4)', '16px'],
                ['Framer Motion', 'tokens.durationSeconds.normal', '0.3'],
                ['Canvas / SVG JS', 'palette.blue[500]', "'#3b82f6'"],
              ].map(([ctx, use, avoid]) => (
              /* eslint-enable design-system/no-hardcoded-colors */
                <tr key={ctx} className="border-b border-[var(--card-border)]/60">
                  <td className="py-1.5 pe-4 font-sans type-ui-body">{ctx}</td>
                  <td className="py-1.5 pe-4 text-[var(--color-success)]">{use}</td>
                  <td className="py-1.5 text-[var(--color-error)] line-through">{avoid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="theme-card-flex p-5 rounded-xl space-y-3">
        <h2 className="type-ui-body font-semibold">Token Files</h2>
        <ul className="space-y-2 type-ui-body">
          {[
            ['tokens.css', 'Single source of truth — CSS custom properties'],
            ['tokens.ts', 'Typed JS mirror for Framer Motion / canvas'],
            ['components.ts', 'Component registry (props, tokens, a11y)'],
          ].map(([file, desc]) => (
            <li key={file} className="flex gap-2">
              <code className="type-ui-meta px-1.5 py-0.5 rounded bg-foreground/8 shrink-0">{file}</code>
              <span className="text-muted-foreground">{desc}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="theme-card-flex p-5 rounded-xl space-y-3">
        <h2 className="type-ui-body font-semibold">Theme Compatibility</h2>
        <p className="type-ui-body text-muted-foreground">Every new color must work across all three themes:</p>
        <div className="flex gap-2">
          {['Light', 'Dark', 'Colorful'].map(t => (
            <span key={t} className="px-3 py-1 type-ui-meta font-medium rounded-full bg-primary/10 text-primary">{t}</span>
          ))}
        </div>
        <p className="type-ui-body text-muted-foreground">
          Define defaults in <code className="type-ui-meta bg-foreground/8 px-1 rounded">:root</code> and
          override in each <code className="type-ui-meta bg-foreground/8 px-1 rounded">.theme-*</code> block.
        </p>
      </div>

      <div className="theme-card-flex p-5 rounded-xl space-y-3">
        <h2 className="type-ui-body font-semibold">Naming Conventions</h2>
        <ul className="space-y-1 type-ui-body text-muted-foreground">
          <li><strong className="text-foreground">Components:</strong> PascalCase — <code className="type-ui-meta">CardContent.tsx</code></li>
          <li><strong className="text-foreground">Hooks/utils:</strong> camelCase — <code className="type-ui-meta">useTheme.ts</code></li>
          <li><strong className="text-foreground">Routes:</strong> kebab-case — <code className="type-ui-meta">timeline-cards/page.tsx</code></li>
          <li><strong className="text-foreground">Tokens:</strong> --category-name — <code className="type-ui-meta">--color-blue-500</code>, <code className="type-ui-meta">--space-4</code></li>
        </ul>
      </div>
    </div>
  );
}
