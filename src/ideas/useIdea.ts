'use client';

import { useEffect, useState } from 'react';
import type { WorldId } from '@/worlds/types';
import { loadedIdea, loadIdea, type AnyIdea } from './load';

/** The idea of a world once it is in the browser. */
export function useIdea<World extends WorldId>(world: World): AnyIdea[World] | undefined {
  const [ready, setReady] = useState<WorldId | null>(null);
  useEffect(() => {
    let wanted = true;
    void loadIdea(world).then((there) => {
      if (wanted && there) setReady(world);
    });
    return () => {
      wanted = false;
    };
  }, [world]);
  return ready === world ? loadedIdea(world) : undefined;
}
