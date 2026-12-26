'use client';

import { useRef } from 'react';
import Opening from '@/design-system/space/Opening';
import { useScrollProgress } from '@/design-system/space/scroll';

/** From the top of the page until it has left the screen. */
const LEAVE = [[0, 0], [1, 0]] as const;

/** The one opening of the gallery, and the light that falls from it on the wall. It comes a little nearer as you set off. */
export default function GalleryOpening() {
  const place = useRef<HTMLDivElement>(null);
  useScrollProgress(
    place,
    (progress) => {
      const view = place.current?.querySelector<HTMLElement>('.opening-view');
      if (view) view.style.transform = progress === null ? '' : `scale(${(1 + progress * 0.16).toFixed(4)})`;
    },
    { range: LEAVE },
  );
  return (
    <div ref={place} className="gallery-opening" aria-hidden="true">
      <span className="gallery-light" />
      <Opening />
    </div>
  );
}
