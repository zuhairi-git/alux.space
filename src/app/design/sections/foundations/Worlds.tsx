'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import Segmented from '@/components/ui/Segmented';
import { useWorld } from '@/context/WorldContext';
import Opening from '@/design-system/space/Opening';
import enCatalog from '@/locales/en/common.json';
import { prefetchWorld } from '@/worlds/assets';
import { WORLDS } from '@/worlds/registry';
import type { AppearancePreference, ResolvedAppearance, WorldDefinition, WorldId } from '@/worlds/types';
import { doorSize } from '../../shared/door-sizes';
import { Note, Part, Terms } from '../../shared/Samples';
import Usage from '../../shared/Usage';

/** Where the light comes from. The colours in scenes.css follow it. */
const LIGHT: Record<WorldId, Partial<Record<ResolvedAppearance, string>>> = {
  original: {
    light: 'Daylight on paper. The planes are indigo glass.',
    dark: 'The lights are down. The ring and the planes shine emerald.',
  },
  nebula: { dark: 'A star behind the crystals lights the clouds from below. It is always night here.' },
  multiverse: {
    light: 'Flat colours on cream paper, a little out of register.',
    dark: 'The same page after dark, in magenta, cyan and yellow.',
  },
  hextech: { light: 'Morning in the forge. The brass is warm.', dark: 'Night in the forge. The core is lit, and it lights the brass.' },
  trisolaris: {
    light: 'Haze over still water, and three suns that are never where you expect them.',
    dark: 'Night. The three suns light the water.',
  },
};

const SIDES: { appearance: ResolvedAppearance; label: string }[] = [
  { appearance: 'light', label: 'Light' },
  { appearance: 'dark', label: 'Dark' },
];

const APPEARANCES: { value: AppearancePreference; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'As on this device' },
];

const PAINTS = ['--sc-sky-1', '--sc-sky-4', '--sc-glow', '--sc-wall', '--sc-accent', '--sc-ink'];

/** The Latin typefaces of a world: the one for titles, then the one for text. */
const facesOf = ({ fonts }: WorldDefinition) => [
  ...new Set(fonts.filter(({ lang }) => !lang).map(({ spec }) => spec.match(/"(.+)"/)?.[1])),
];

function World({ definition }: { definition: WorldDefinition }) {
  const { world, resolvedAppearance, travelTo } = useWorld();
  const { id, appearances, inspiration } = definition;
  const { name, tagline } = enCatalog.worlds[id];
  const [title, text] = facesOf(definition);
  return (
    <li className="guide-world-room">
      <span className="lit-door" style={doorSize(id)} data-world={id} data-appearance={resolvedAppearance} aria-hidden="true">
        <Opening world={id} />
      </span>
      <div>
        <h2 className="type-h1">{name}</h2>
        <p className="type-lead mt-2">
          {tagline}
          {inspiration && `, inspired by ${inspiration}`}.
        </p>
        <dl className="guide-world-room__light">
          {SIDES.filter(({ appearance }) => appearances.includes(appearance)).map(({ appearance, label }) => (
            <div key={appearance}>
              <dt className="type-ui-label">{label}</dt>
              <dd>
                <span className="guide-paints" data-world={id} data-appearance={appearance} aria-hidden="true">
                  {PAINTS.map((paint) => (
                    <span key={paint} style={{ background: `var(${paint})` }} />
                  ))}
                </span>
                <span className="type-ui-body">{LIGHT[id][appearance]}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="type-ui-body text-quiet mt-5">{text ? `Titles in ${title}, text in ${text}.` : `Set in ${title}.`}</p>
        <div className="mt-5">
          {id === world ? (
            <p className="type-ui-label flex min-h-11 items-center text-[var(--primary)]">You are here</p>
          ) : (
            <Button
              variant="secondary"
              data-reach-world={id}
              onPointerEnter={() => prefetchWorld(id)}
              onFocus={() => prefetchWorld(id)}
              onClick={(event) => {
                const door = event.currentTarget.closest('.guide-world-room')?.querySelector<HTMLElement>('.lit-door');
                void travelTo(id, { origin: door ?? event.currentTarget, undoable: true });
              }}
            >
              Go in
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}

export default function WorldsSection() {
  const { appearance, setAppearance } = useWorld();
  return (
    <>
      <Segmented label="Light" options={APPEARANCES} value={appearance} onChange={setAppearance} />
      <ol className="guide-world-rooms">
        {WORLDS.map((definition) => (
          <World key={definition.id} definition={definition} />
        ))}
      </ol>

      <Part title="What a world changes">
        <Terms
          terms={[
            { name: 'The opening', text: 'Its outline is cut into every opening of the site.' },
            { name: 'The colours', text: 'One block for each light in worlds/scenes.css. Everything else is made from it.' },
            { name: 'The typefaces', text: 'One for titles and one for text, in every alphabet the site uses.' },
            { name: 'The scenery', text: 'Drawn live by a shader that tells the story of the world: two cities across a tear, one city on two levels, three suns over a dry plain, the birth of a star, tangled lines that find their order.' },
          ]}
        />
        <Note className="mt-14">
          <p>
            A world never changes what a page says, the order it says it in, or how a control works. Your choice is kept on
            this device and is there before the first paint, so a page never flashes in the wrong world.
          </p>
        </Note>
        <Usage
          code={`import { useWorld } from '@/context/WorldContext';

const { world, resolvedAppearance, travelTo, setAppearance } = useWorld();

travelTo('hextech', { origin: button, undoable: true });   // the new world opens from the button
setAppearance('dark');                                     // 'light', 'dark' or 'system'`}
        />
      </Part>
    </>
  );
}
