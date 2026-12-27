'use client';

import type { CSSProperties } from 'react';
import { useWorld } from '@/context/WorldContext';
import Picture from '@/design-system/space/Picture';

/** A door of the visitor's world. It stands open on the far shore, not on the view the page begins with. */
export default function Door() {
  const { world } = useWorld();
  return (
    <span className="work-door lit-door" style={{ '--w': 520, '--h': 660 } as CSSProperties} aria-hidden="true">
      <span className="opening" data-door={world}>
        <span className="opening-view">
          <Picture name="end" />
        </span>
      </span>
    </span>
  );
}
