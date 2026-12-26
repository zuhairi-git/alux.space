import type { PictureSet } from '@/design-system/space/sheets';
import type { WorldId } from '@/worlds/types';
import { pictures as hextech } from './hextech/pictures';
import { pictures as multiverse } from './multiverse/pictures';
import { pictures as nebula } from './nebula/pictures';
import { pictures as original } from './original/pictures';
import { pictures as trisolaris } from './trisolaris/pictures';

/**
 * Where each world's pictures are and how large. The pictures themselves load one by one.
 * A world whose table is empty shows its drawn stand-ins (./drawn).
 */
export const pictureSets: Readonly<Record<WorldId, PictureSet>> = { original, nebula, multiverse, hextech, trisolaris };

/** False while a world still waits for its pictures. */
export const hasPictures = (world: WorldId) => Object.keys(pictureSets[world].files).length > 0;
