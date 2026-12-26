import React from 'react';
import { CAPTION, CAPTION_STRONG } from './caption';

/** The small heading above one group of examples. */
export function DemoLabel({ children, className = 'mb-3' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`type-ui-meta font-medium uppercase tracking-wider ${CAPTION} ${className}`}>{children}</h2>
  );
}

/** The heading of a part of a section, with an optional line under it. */
export function PartHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-4 space-y-1">
      <h2 className={`type-ui-body font-semibold ${CAPTION_STRONG}`}>{title}</h2>
      {children && <p className={`type-ui-meta ${CAPTION}`}>{children}</p>}
    </div>
  );
}
