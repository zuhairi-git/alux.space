import type { WorldId } from '@/worlds/types';

/** Everything the world needs to be drawn. Wait for this before you change to it. */
export const loadScenery = (world: WorldId) => import('./engine').then(({ ready }) => ready(world));
