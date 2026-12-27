'use client';

import type { CSSProperties } from 'react';
import Drawing, { type Look } from './Drawing';

/**
 * end: the last view of the walk, with room for words beside it or above it.
 * rest: the heart of the world, to hang anywhere. room: only the open landscape, very calm.
 */
export type PictureName = 'end' | 'rest' | 'room';

const looks: Record<PictureName, (width: number, height: number) => Look> = {
  end: (width, height) =>
    width > height
      ? { heart: [0.745, 0.34], reach: 0.29, horizon: 0.6, story: 1, walk: 4.1, calm: 0.86, foot: 1 }
      : { heart: [0.5, 0.42], reach: Math.min(0.2, (0.36 * width) / height), horizon: 0.55, story: 1, walk: 4.7, calm: 0.86, foot: 1 },
  rest: (width, height) =>
    width > height * 1.35
      ? { heart: [0.7, 0.46], reach: 0.34, horizon: 0.62, story: 0.3, walk: 1.2 }
      : { heart: [0.5, 0.48], reach: (0.4 * Math.min(width, height)) / height, horizon: 0.62, story: 0.3, walk: 1.2 },
  room: () => ({ heart: [0.7, 0.4], reach: 0.34, horizon: 0.66, story: 0.5, walk: 2.4, open: 1, calm: 1, foot: 1 }),
};

/**
 * A view of the current world outside a walk. It fills the box `className` gives it, or is
 * three by two. Always decorative.
 */
export default function Picture({ name, className = '' }: { name: PictureName; className?: string }) {
  return (
    <span data-picture={name} className={`picture ${className}`} aria-hidden="true" style={{ '--shape': '3 / 2' } as CSSProperties}>
      <Drawing look={looks[name]} />
    </span>
  );
}
