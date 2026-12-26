import type { CSSProperties } from 'react';
import type { WorldId } from '@/worlds/types';

/** The size of each world's door in units of the wall it is cut in, as on the wall of doors (WorldExplorer.tsx). */
const SIZES: Record<WorldId, [width: number, height: number]> = {
  original: [520, 660],
  nebula: [540, 740],
  multiverse: [560, 700],
  hextech: [520, 700],
  trisolaris: [380, 706],
};

export const doorSize = (world: WorldId) => ({ '--w': SIZES[world][0], '--h': SIZES[world][1] }) as CSSProperties;
