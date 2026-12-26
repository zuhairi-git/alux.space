import React from 'react';
import { doors } from '@/scenery/doors';
import type { WorldId } from '@/worlds/types';

/** The outline of a world's door in a box that fits it, from its board of 800 by 850. */
export const DOOR_BOX = '118 74 572 716';

/**
 * The door of a world, small: its frame as a line and its leaf ajar in the
 * accent. Beside the name in the header.
 */
export default function DoorMark({ world, className = '' }: { world: WorldId; className?: string }) {
  const { path, leaf } = doors[world];
  return (
    <svg viewBox={DOOR_BOX} className={className} aria-hidden="true" focusable="false">
      <path d={path} fill="currentColor" className="site-brand__leaf" style={{ transformOrigin: `${leaf.hinge}px 0` }} />
      <path d={path} fill="none" stroke="currentColor" strokeWidth="44" strokeLinejoin="round" />
    </svg>
  );
}
