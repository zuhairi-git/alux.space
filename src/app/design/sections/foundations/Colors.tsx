import React from 'react';
import { CAPTION } from '../../shared/caption';
import { PartHeading } from '../../shared/DemoLabel';
import Swatch from '../../shared/Swatch';
import { rawPaletteGroups } from './raw-palette';
import { semanticColorGroups, type ColorGroup } from './semantic-colors';
import StateColors from './StateColors';

function ColorGroupBlock({ group, tokens }: ColorGroup) {
  return (
    <div>
      <h3 className={`type-ui-meta font-mono mb-2 ${CAPTION}`}>{group}</h3>
      <div className="flex flex-wrap gap-3">
        {tokens.map((token) => (
          <Swatch
            key={token.name}
            token={token.name}
            label={token.label}
            description={token.description}
            sampleClassName="w-12 h-12 rounded-lg border border-[var(--card-border)] shadow-sm"
            // `background`, not `background-color`: the cosmic token is a gradient.
            sampleStyle={{ background: `var(${token.name})` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ColorsSection() {
  return (
    <div className="space-y-10">
      <section>
        <div className="mb-4 p-3 rounded-lg border border-[var(--card-border)] bg-[var(--card-from-bg)] type-ui-meta text-muted-foreground">
          <strong className="text-foreground">Semantic tokens</strong> are theme-resolved — they automatically switch
          value across light / dark / colorful themes. Primary tokens reference{' '}
          <code className="font-mono">--palette-primary-{'{tone}'}</code> and update with the active tonal palette.
        </div>
        <div className="space-y-6">
          {semanticColorGroups.map((group) => (
            <ColorGroupBlock key={group.group} {...group} />
          ))}
        </div>
      </section>

      <section>
        <PartHeading title="Raw Palette">
          Fixed <code className="font-mono">--color-*</code> tokens — prefer semantic tokens unless you need a specific
          shade.
        </PartHeading>
        <div className="space-y-6">
          {rawPaletteGroups.map((group) => (
            <ColorGroupBlock key={group.group} {...group} />
          ))}
        </div>
      </section>

      <StateColors />
    </div>
  );
}
