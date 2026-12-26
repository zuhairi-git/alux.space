import React from 'react';
import Swatch from '../../shared/Swatch';
import { shadowTokens } from './scale-tokens';

export default function ShadowsSection() {
  return (
    <div className="flex flex-wrap gap-6">
      {shadowTokens.map((token) => (
        <Swatch
          key={token.name}
          token={token.name}
          label={token.label}
          sampleClassName="w-16 h-16 rounded-lg bg-[var(--card-from-bg)] border border-[var(--card-border)]"
          sampleStyle={{ boxShadow: `var(${token.name})` }}
        />
      ))}
    </div>
  );
}
