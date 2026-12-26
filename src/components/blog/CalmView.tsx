'use client';

import { useWorld } from '@/context/WorldContext';
import Picture from '@/design-system/space/Picture';
import Scene from '@/design-system/space/Scene';
import { pictureSets } from '@/scenery/pictures';

/** The calm view of the world, for behind a window. Until a world has its picture, the scene itself is there. */
export default function CalmView() {
  const { world } = useWorld();
  return pictureSets[world].files.rest ? <Picture name="rest" /> : <Scene name="rest" />;
}
