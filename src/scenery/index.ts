import { lightOf, prepare, type Light, type StandIns } from '@/design-system/space/sheets';
import type { WorldId } from '@/worlds/types';

/** The blurred first pixels of each world, each in its own file so only the active one is downloaded. */
const loaders: Record<WorldId, () => Promise<{ standIns: StandIns }>> = {
  original: () => import('./original/stand-ins'),
  nebula: () => import('./nebula/stand-ins'),
  multiverse: () => import('./multiverse/stand-ins'),
  hextech: () => import('./hextech/stand-ins'),
  trisolaris: () => import('./trisolaris/stand-ins'),
};

const loaded: Partial<Record<WorldId, StandIns>> = {};

export const loadedStandIns = (world: WorldId) => loaded[world];

export async function fetchStandIns(world: WorldId) {
  loaded[world] ??= (await loaders[world]()).standIns;
  return loaded[world];
}

/** The pictures you would see of a world right now. Wait for this before you change to it. */
export async function loadScenery(world: WorldId, light: Light = lightOf(document.documentElement.dataset.appearance)) {
  await Promise.all([fetchStandIns(world), prepare(world, light)]);
}
