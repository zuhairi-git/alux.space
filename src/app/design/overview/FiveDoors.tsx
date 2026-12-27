'use client';

import React from 'react';
import Segmented from '@/components/ui/Segmented';
import { useWorld } from '@/context/WorldContext';
import Opening from '@/design-system/space/Opening';
import enCatalog from '@/locales/en/common.json';
import { prefetchWorld } from '@/worlds/assets';
import { WORLDS } from '@/worlds/registry';
import type { AppearancePreference } from '@/worlds/types';
import { doorSize } from '../shared/door-sizes';

const APPEARANCES: { value: AppearancePreference; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'As on this device' },
];

/** Four doors on one floor. Choose one, and the whole site is in its world. */
export default function FiveDoors() {
  const { world, appearance, resolvedAppearance, setAppearance, travelTo } = useWorld();
  return (
    <>
      <p className="type-reading measure-reading">
        The same pages stand in four places. A world brings its own door, colours, typefaces and light. The words, the
        layout and the controls stay where they are. Choose a door, and the whole site goes with you.
      </p>
      <Segmented className="guide-doors__light" label="Light" options={APPEARANCES} value={appearance} onChange={setAppearance} />
      <ul className="world-wall__doors">
        {WORLDS.map(({ id, inspiration }) => (
          <li key={id}>
            <button
              type="button"
              className="world-door"
              style={doorSize(id)}
              data-reach-world={id}
              aria-current={id === world || undefined}
              onPointerEnter={() => prefetchWorld(id)}
              onFocus={() => prefetchWorld(id)}
              onClick={(event) => {
                if (id === world) return;
                const door = event.currentTarget.querySelector<HTMLElement>('.lit-door');
                void travelTo(id, { origin: door ?? event.currentTarget, undoable: true });
              }}
            >
              <span className="lit-door" data-world={id} data-appearance={resolvedAppearance}>
                <Opening world={id} />
              </span>
              <span className="world-door__words">
                <span className="world-door__name">{enCatalog.worlds[id].name}</span>
                <span className="world-door__line">{enCatalog.worlds[id].tagline}</span>
                {inspiration && <span className="world-door__source">Inspired by {inspiration}</span>}
                {id === world && <span className="world-door__here">You are here</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
