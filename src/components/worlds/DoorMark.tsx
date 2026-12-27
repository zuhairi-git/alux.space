import React from 'react';
import { doors } from '@/scenery/doors';
import type { WorldId } from '@/worlds/types';

/** The opening of a world, small: its outline as a line. */
export default function DoorMark({ world, className = '' }: { world: WorldId; className?: string }) {
  return (
    <svg viewBox="78 52 644 760" className={className} aria-hidden="true" focusable="false">
      <path d={doors[world].path} fill="none" stroke="currentColor" strokeWidth="40" strokeLinejoin="round" />
    </svg>
  );
}
