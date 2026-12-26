import React from 'react';
import Swatch from '../../shared/Swatch';
import { radiusTokens } from './scale-tokens';

export default function RadiusSection() {
  return (
    <div className="flex flex-wrap gap-4">
      {radiusTokens.map((token) => (
        <Swatch
          key={token.name}
          token={token.name}
          label={token.label}
          sampleClassName="w-14 h-14 border-2 border-primary/50 bg-primary/10"
          sampleStyle={{ borderRadius: `var(${token.name})` }}
        />
      ))}
    </div>
  );
}
