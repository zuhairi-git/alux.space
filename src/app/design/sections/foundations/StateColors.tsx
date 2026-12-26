import React from 'react';
import { CAPTION, CAPTION_STRONG } from '../../shared/caption';
import { PartHeading } from '../../shared/DemoLabel';

const STATES = ['success', 'warning', 'error', 'info'] as const;

/** Each style names the token of its sample and the token of the text that goes with it. */
const STYLES = [
  { label: 'Filled', sample: 'bg', text: '' },
  { label: 'Outline', sample: 'border', text: '' },
  { label: 'Soft', sample: 'soft-bg', text: '-soft' },
] as const;

const COLUMNS = 'grid grid-cols-[88px_1fr_1fr_1fr] gap-x-4 px-2';

export default function StateColors() {
  return (
    <section>
      <PartHeading title="State Colors">
        Theme-resolved status feedback tokens. Error is wired to <code className="font-mono">--palette-error-40</code>.
      </PartHeading>
      <div className="overflow-x-auto">
        <div className="min-w-[520px]">
          <div className={`${COLUMNS} mb-2`}>
            <div />
            {STYLES.map((style) => (
              <div key={style.label} className={`type-ui-meta font-semibold uppercase tracking-wider ${CAPTION}`}>
                {style.label}
              </div>
            ))}
          </div>
          <div className="divide-y divide-[var(--card-border)]">
            {STATES.map((state) => (
              <div key={state} className={`${COLUMNS} items-center py-3`}>
                <div className={`type-ui-meta font-semibold capitalize ${CAPTION_STRONG}`}>{state}</div>
                {STYLES.map((style) => {
                  const sample = `--color-${state}-${style.sample}`;
                  return (
                    <div key={style.label} className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-7 h-7 shrink-0 rounded-md"
                        style={style.sample === 'border' ? { border: `2px solid var(${sample})` } : { background: `var(${sample})` }}
                      />
                      <div className="min-w-0">
                        <div className={`font-mono type-ui-meta truncate ${CAPTION}`}>{sample}</div>
                        <div
                          className="font-mono type-ui-meta truncate"
                          style={{ color: `var(--demo-caption, var(--color-${state}${style.text}))` }}
                        >
                          --color-{state}
                          {style.text}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
