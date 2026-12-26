import React from 'react';
import CopyButton from '../../shared/CopyButton';
import { spacingTokens } from './scale-tokens';

export default function SpacingSection() {
  return (
    <div className="space-y-2">
      {spacingTokens.map((token) => (
        <CopyButton key={token.name} text={token.name} className="flex items-center gap-2 max-sm:min-h-11">
          <span aria-hidden="true" className="block h-4 bg-primary/40 rounded" style={{ width: `var(${token.name})` }} />
          <span className="type-ui-meta text-muted-foreground whitespace-nowrap">{token.label}</span>
        </CopyButton>
      ))}
    </div>
  );
}
