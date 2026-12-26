import React from 'react';
import { CAPTION } from '../../shared/caption';

const GRADIENTS = [
  {
    label: 'Primary',
    css: 'linear-gradient(135deg, var(--gradient-start), var(--gradient-mid), var(--gradient-end))',
    token: '--gradient-start → --gradient-end',
  },
  {
    label: 'Card',
    css: 'linear-gradient(to bottom right, var(--card-from-bg), var(--card-to-bg))',
    token: '--card-from-bg → --card-to-bg',
  },
  {
    label: 'Cosmic',
    css: 'var(--gradient-cosmic)',
    token: '--gradient-cosmic',
    foreground: 'var(--text-on-cosmic)',
    foregroundToken: '--text-on-cosmic',
    note: 'Adapts to the active theme. Darker stops keep the surface modern while the dedicated foreground token stays readable.',
  },
  {
    label: 'Ember (Colorful)',
    css: 'linear-gradient(135deg, var(--color-ember-400) 0%, var(--color-ember-600) 55%, var(--color-cobalt-700) 100%)',
    token: '--color-ember-400 → --color-cobalt-700',
  },
];

export default function GradientsSection() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {GRADIENTS.map((g) => (
        <div key={g.label} className="flex flex-col items-center gap-2">
          <div
            className="relative w-full h-24 rounded-xl border border-[var(--card-border)] overflow-hidden"
            style={{ background: g.css }}
          >
            {g.foreground ? (
              <div className="absolute inset-0 flex items-end justify-between p-3" style={{ color: g.foreground }}>
                <span className="type-ui-body font-semibold">Readable cosmic text</span>
                <span className="type-ui-meta font-mono">{g.foregroundToken}</span>
              </div>
            ) : null}
          </div>
          <span className={`type-ui-meta font-medium ${CAPTION}`}>{g.label}</span>
          <span className={`type-ui-meta font-mono text-center ${CAPTION}`}>{g.token}</span>
          {g.note ? <span className={`type-ui-meta leading-5 text-center ${CAPTION}`}>{g.note}</span> : null}
        </div>
      ))}
    </div>
  );
}
