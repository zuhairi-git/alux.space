'use client';

import React, { useId } from 'react';
import { useWorld } from '@/context/WorldContext';
import { doors } from '@/scenery/doors';
import type { WorldId } from '@/worlds/types';
import { DOOR_BOX } from './DoorMark';

/*
 * Something is on its way: the door of the world, and its light, which rises
 * and sinks behind it. Small beside a line of text, larger on an empty page.
 * It never pretends to know a percentage. Without movement the light simply
 * stands in the doorway. Colours and movement: section 6 of engine.css.
 */

export type WorldLoaderSize = 'sm' | 'md' | 'lg';

interface WorldLoaderProps {
  size?: WorldLoaderSize;
  /** Accessible label. Omit when a parent region already announces loading. */
  label?: string;
  /** Show the label under the door as well as to assistive tech. */
  showLabel?: boolean;
  /** The door of another world (the travel status). */
  world?: WorldId;
  className?: string;
}

/** Where the water meets the sky behind the door, on its board. */
const HORIZON = 560;

export default function WorldLoader({ size = 'md', label, showLabel = false, world, className = '' }: WorldLoaderProps) {
  const { world: here, resolvedAppearance } = useWorld();
  const id = useId();
  const shown = world ?? here;
  const { path } = doors[shown];

  return (
    <span
      className={`world-loader world-loader--${size} ${className}`}
      data-world={world}
      data-appearance={world && resolvedAppearance}
      role={label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
    >
      <svg className="world-loader__door" viewBox={DOOR_BOX} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop className="world-loader__sky" offset="0" />
            <stop className="world-loader__low" offset="0.68" />
          </linearGradient>
          <clipPath id={`${id}-door`}>
            <path d={path} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id}-door)`}>
          <rect x="100" y="60" width="610" height="740" fill={`url(#${id}-sky)`} />
          <circle className="world-loader__light" cx="400" cy={HORIZON - 40} r="92" />
          <rect className="world-loader__water" x="100" y={HORIZON} width="610" height="240" />
        </g>
        <path className="world-loader__frame" d={path} />
      </svg>
      {label && <span className={showLabel ? 'world-loader__label' : 'sr-only'}>{label}</span>}
    </span>
  );
}
