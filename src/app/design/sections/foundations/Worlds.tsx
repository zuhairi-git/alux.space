'use client';

import React from 'react';
import Button from '@/components/ui/Button';
import Segmented from '@/components/ui/Segmented';
import { useWorld } from '@/context/WorldContext';
import Sketch from '@/ideas/Sketch';
import enCatalog from '@/locales/en/common.json';
import { prefetchWorld } from '@/worlds/assets';
import { resolveAppearance, WORLDS } from '@/worlds/registry';
import type { AppearancePreference, ResolvedAppearance, WorldDefinition, WorldId } from '@/worlds/types';
import { Note, Part, Terms } from '../../shared/Samples';
import Usage from '../../shared/Usage';

/** The colours of a world in a few words. The values are in scenes.css. */
const LIGHT: Record<WorldId, Partial<Record<ResolvedAppearance, string>>> = {
  original: {
    light: 'Ink on paper, and one line of indigo.',
    dark: 'The lights are down, and the line is emerald.',
  },
  nebula: { dark: 'Deep violet, with points of pink and blue. It is always night here.' },
  multiverse: {
    light: 'Flat colours on cream paper, a little out of register.',
    dark: 'The same page after dark, in magenta, cyan and yellow.',
  },
  trisolaris: {
    light: 'A cool, pale page, and three bodies in orange, blue and violet.',
    dark: 'The same three bodies at night.',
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

const PAINTS = ['--sc-wall', '--sc-wall-shade', '--sc-trim-1', '--sc-trim-2', '--sc-trim-3', '--sc-accent', '--sc-ink'];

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
    <li className="guide-world">
      <span className="world-picture" data-world={id} data-appearance={resolveAppearance(id, resolvedAppearance, false)}>
        <Sketch world={id} />
      </span>
      <div>
        <h2 className="type-h1">{name}</h2>
        <p className="type-lead mt-2">
          {tagline}
          {inspiration && ` Inspired by ${inspiration}.`}
        </p>
        <dl className="guide-world__light">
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
                const picture = event.currentTarget.closest('.guide-world')?.querySelector<HTMLElement>('.world-picture');
                void travelTo(id, { origin: picture ?? event.currentTarget, undoable: true });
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
      <ol className="guide-worlds">
        {WORLDS.map((definition) => (
          <World key={definition.id} definition={definition} />
        ))}
      </ol>

      <Part title="What a world changes">
        <Terms
          terms={[
            { name: 'The colours', text: 'One block for each light in worlds/scenes.css. Everything else is made from it.' },
            { name: 'The typefaces', text: 'One for titles and one for text, in every alphabet the site uses.' },
            { name: 'The idea', text: 'One thing to play with: a crowded page that clears up, voices that find an order, a thought that fits any look, or three bodies in balance.' },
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

travelTo('trisolaris', { origin: button, undoable: true });   // the new world opens from the button
setAppearance('dark');                                     // 'light', 'dark' or 'system'`}
        />
      </Part>
    </>
  );
}
