import type { WorldId } from '@/worlds/types';
import type { Draw, StageComponent } from './types';

type Idea<World extends WorldId> = { Stage: StageComponent<World>; sketch: () => Draw };
export type AnyIdea = { [World in WorldId]: Idea<World> };

/* Only the idea of the world you are in comes to the browser. */
const files: { [World in WorldId]: () => Promise<Idea<World>> } = {
  original: () => import('./original'),
  nebula: () => import('./nebula'),
  multiverse: () => import('./multiverse'),
  trisolaris: () => import('./trisolaris'),
};
const here: Partial<AnyIdea> = {};
const coming = new Map<WorldId, Promise<boolean>>();

/** Resolves when an idea can be shown. False when it could not be loaded; the next time it is tried again. */
export function loadIdea(world: WorldId): Promise<boolean> {
  let promise = coming.get(world);
  if (!promise) {
    promise = files[world]().then(
      (idea) => {
        Object.assign(here, { [world]: idea });
        return true;
      },
      () => {
        coming.delete(world);
        return false;
      },
    );
    coming.set(world, promise);
  }
  return promise;
}

export const loadedIdea = <World extends WorldId>(world: World): AnyIdea[World] | undefined => here[world];
