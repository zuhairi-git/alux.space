'use client';

import React from 'react';
import Segmented from '@/components/ui/Segmented';
import WorldChoice, { pictureOf } from '@/components/worlds/WorldChoice';
import { useWorld } from '@/context/WorldContext';
import enCatalog from '@/locales/en/common.json';
import { prefetchWorld } from '@/worlds/assets';
import { resolveAppearance, WORLDS } from '@/worlds/registry';
import type { AppearancePreference } from '@/worlds/types';

const APPEARANCES: { value: AppearancePreference; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'As on this device' },
];

/** The four worlds side by side. Choose one, and the whole site is in it. */
export default function FourWorlds() {
  const { world, appearance, resolvedAppearance, setAppearance, travelTo } = useWorld();
  return (
    <>
      <p className="type-reading measure-reading">
        The same pages in four worlds. A world brings its own idea, colours and typefaces. The words, the layout and the
        controls stay where they are. Choose one, and the whole site goes with you.
      </p>
      <Segmented className="mt-6" label="Light" options={APPEARANCES} value={appearance} onChange={setAppearance} />
      <ul className="world-choices mt-10">
        {WORLDS.map(({ id }) => (
          <li key={id}>
            <WorldChoice
              world={id}
              appearance={resolveAppearance(id, resolvedAppearance, false)}
              name={enCatalog.worlds[id].name}
              line={enCatalog.worlds[id].tagline}
              here={id === world ? 'You are here' : undefined}
              onPointerEnter={() => prefetchWorld(id)}
              onFocus={() => prefetchWorld(id)}
              onClick={(event) => {
                if (id !== world) void travelTo(id, { origin: pictureOf(event.currentTarget), undoable: true });
              }}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
