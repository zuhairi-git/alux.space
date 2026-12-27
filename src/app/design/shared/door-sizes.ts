import type { CSSProperties } from 'react';
import type { WorldId } from '@/worlds/types';

/** The size of each world's opening in units of the wall it is cut in, as on the wall of worlds (WorldExplorer.tsx). */
const SIZES: Record<WorldId, [width: number, height: number]> = {
  original: [500, 638],
  nebula: [524, 682],
  multiverse: [566, 706],
  hextech: [554, 640],
  trisolaris: [576, 576],
};

export const doorSize = (world: WorldId) => ({ '--w': SIZES[world][0], '--h': SIZES[world][1] }) as CSSProperties;
