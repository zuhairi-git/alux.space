'use client';

import React from 'react';
import Scene from '@/design-system/space/Scene';

/** A low, wide window with the world outside: a rest between two chapters. Decorative. */
export default function WideView({ className = '' }: { className?: string }) {
  return (
    <span className={`guide-wide-view ${className}`} aria-hidden="true">
      <span>
        <Scene name="rest" />
      </span>
    </span>
  );
}
