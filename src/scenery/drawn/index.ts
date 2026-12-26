import type { ComponentType } from 'react';
import type { LayerDepth } from '@/design-system/space/camera';
import type { Life } from '@/design-system/space/sheets';
import type { WorldId } from '@/worlds/types';
import { hextech, multiverse, nebula, trisolaris } from './others';
import { original } from './original';

/**
 * What a world looks like until its pictures are there: simple shapes in its own scene
 * colours (--sc-*, one set per world and appearance).
 */
export type Drawings = {
  /** The landscape, from back to front. */
  layers: readonly (LayerDepth & { id: string; art: ComponentType; front?: boolean; detail?: boolean; life?: Life })[];
  /** Pictures that stand alone: "end", "room", "mark". */
  pictures: Readonly<Record<string, ComponentType | undefined>>;
};

export const drawings: Readonly<Record<WorldId, Drawings>> = { original, nebula, multiverse, hextech, trisolaris };
