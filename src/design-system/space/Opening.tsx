'use client';

import { useWorld } from '@/context/WorldContext';
import { resolveAppearance } from '@/worlds/registry';
import type { WorldId } from '@/worlds/types';
import type { Camera } from './camera';
import Scene, { type SceneName } from './Scene';

/** A small door or window in a wall, with the live world behind it. Decorative. */
export default function Opening({
  world: shown,
  scene = 'rest',
  camera,
  className = '',
}: {
  /** Another world. Leave out for the current one. */
  world?: WorldId;
  scene?: SceneName;
  camera?: Camera;
  className?: string;
}) {
  const { world, resolvedAppearance } = useWorld();
  return (
    <span className={`opening ${className}`} data-door={shown ?? world} data-world={shown} data-appearance={shown && resolveAppearance(shown, resolvedAppearance, false)} aria-hidden="true">
      <span className="opening-view">
        <Scene name={scene} camera={camera} world={shown} />
      </span>
    </span>
  );
}
