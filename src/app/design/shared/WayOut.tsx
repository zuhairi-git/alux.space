'use client';

import React, { useRef, type CSSProperties } from 'react';
import { useWorld } from '@/context/WorldContext';
import { mix } from '@/design-system/space/camera';
import Opening from '@/design-system/space/Opening';
import { useScrollProgress } from '@/design-system/space/scroll';
import { hasPictures } from '@/scenery/pictures';
import { doorSize } from './door-sizes';

/** From the moment you set off until the opening has left at the top. */
const LEAVING = [[0, 0.2], [1, 0]] as const;

/**
 * The one opening of a page: the door of the world you are in, or a low window
 * beside a door that would be too tall. It comes a little nearer as you scroll.
 * Decorative. Its size is --unit times the size of the door (design.css).
 */
export default function WayOut({
  shape = 'door',
  along = 0.3,
  className = '',
}: {
  shape?: 'door' | 'window';
  /** How far along the way you look from: 0 at the start, 1 at the end. */
  along?: number;
  className?: string;
}) {
  const { world } = useWorld();
  const root = useRef<HTMLSpanElement>(null);
  // A drawn world has a camera. A picture of the view can only be looked at closer.
  const near = hasPictures(world) ? 1 + along * 0.55 : 1;

  useScrollProgress(
    root,
    (progress) => {
      const view = root.current?.querySelector<HTMLElement>('.opening-view');
      if (!root.current || !view) return;
      root.current.style.transform = progress ? `translateY(${(progress * 9).toFixed(2)}%) scale(${(1 + progress * 0.1).toFixed(4)})` : '';
      view.style.transform = `scale(${(near * (1 + (progress ?? 0) * 0.24)).toFixed(4)})`;
    },
    { range: LEAVING },
  );

  return (
    <span
      ref={root}
      className={`lit-door guide-way-out guide-way-out--${shape} ${className}`}
      style={shape === 'door' ? doorSize(world) : ({ '--w': 720, '--h': 380 } as CSSProperties)}
      aria-hidden="true"
    >
      <Opening camera={{ x: 0, y: 0, z: mix(0.8, 4.4, along) }} />
    </span>
  );
}
