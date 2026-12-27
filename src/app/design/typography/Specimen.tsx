'use client';

import React, { useEffect, useState } from 'react';
import { useWorld } from '@/context/WorldContext';
import { LOCALE_CONFIG, i18n, type Locale } from '@/i18n';
import { WORLDS, getWorld, isWorldId } from '@/worlds/registry';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import PageTitle from '../shared/PageTitle';
import type { StressCopy } from './copy';
import Detail from './Detail';
import Compare, { LeakNotice } from './Compare';
import { Options, WORLD_NAMES } from './shared';

/**
 * Typography specimen.
 *
 * Every type role on the site, in every world and all eight languages, with
 * the values the browser actually computed printed beside each sample. Two
 * views: one world in detail, and all worlds side by side with the checks
 * they have to pass. The view, world, appearance and language are kept
 * in the URL (?view=compare&world=trisolaris&appearance=dark&lang=de), so any
 * state can be linked to and captured by scripts/visual-snapshots.js.
 */

type View = 'detail' | 'compare';

const LOCALES = i18n.locales as Locale[];

const isLocale = (value: string | null): value is Locale => !!value && (LOCALES as string[]).includes(value);

const SCRIPT_NOTES: Record<Locale, string> = {
  en: 'Latin',
  fi: 'Latin, long compounds',
  ar: 'Arabic, right to left',
  fa: 'Persian, right to left',
  sv: 'Latin, Å Ä Ö',
  de: 'Latin, long compounds, ß',
  es: 'Latin, Ñ ¿ ¡',
  da: 'Latin, Æ Ø Å',
};

const FACTS = [
  ['A size never travels alone', 'A role sets the family, size, line height, tracking and weight together.'],
  ['Nothing under 14 pixels', 'Two exceptions: the other worlds keep labels of 12 pixels, and the app prototypes follow iOS and Android.'],
  ['Arabic and Persian have their own values', 'No tracking, no capitals, and more room between the lines.'],
];

interface Picked {
  view: View;
  world: WorldId | null;
  appearance: ResolvedAppearance | null;
  locale: Locale;
}

function readUrl(): Picked {
  const params = new URLSearchParams(window.location.search);
  const world = params.get('world');
  const appearance = params.get('appearance');
  const lang = params.get('lang');
  return {
    view: params.get('view') === 'compare' ? 'compare' : 'detail',
    world: isWorldId(world) ? world : null,
    appearance: appearance === 'light' || appearance === 'dark' ? appearance : null,
    locale: isLocale(lang) ? lang : 'en',
  };
}

function writeUrl(picked: Picked) {
  const params = new URLSearchParams(window.location.search);
  const set = (key: string, value: string | null, fallback?: string) => {
    if (value && value !== fallback) params.set(key, value);
    else params.delete(key);
  };
  set('view', picked.view, 'detail');
  set('world', picked.world);
  set('appearance', picked.appearance);
  set('lang', picked.locale, 'en');
  const query = params.toString();
  const url = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
  window.history.replaceState(window.history.state, '', url);
}

export default function Specimen({ stress }: { stress: Record<Locale, StressCopy> }) {
  const site = useWorld();
  const [picked, setPicked] = useState<Picked>({ view: 'detail', world: null, appearance: null, locale: 'en' });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPicked(readUrl());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) writeUrl(picked);
  }, [picked, ready]);

  const world = picked.world ?? site.world;
  const definition = getWorld(world);
  const wanted = picked.appearance ?? site.resolvedAppearance;
  const appearance = definition.appearances.includes(wanted) ? wanted : definition.defaultAppearance;
  const locale = picked.locale;
  const update = (next: Partial<Picked>) => setPicked((current) => ({ ...current, ...next }));

  const sameAsSite = world === site.world;

  return (
    <div>
      <PageTitle
        id="type-specimen"
        title="Type specimen"
        summary="Every type role, in every world and all eight languages. The figures beside the samples are read from the browser at this window width."
      />

      <ul className="mb-14 grid gap-x-8 gap-y-8 sm:grid-cols-3">
        {FACTS.map(([title, body]) => (
          <li key={title}>
            <h2 className="type-h4">{title}</h2>
            <p className="type-body mt-1">{body}</p>
          </li>
        ))}
      </ul>

      <div className="guide-options mb-14">
        <Options<View>
          label="View"
          value={picked.view}
          onChange={(view) => update({ view })}
          options={[
            { id: 'detail', label: 'One world in detail' },
            { id: 'compare', label: 'All worlds side by side' },
          ]}
        />
        {picked.view === 'detail' && (
          <>
            <Options<WorldId>
              label="World"
              value={world}
              onChange={(id) => update({ world: id })}
              options={WORLDS.map((w) => ({ id: w.id, label: WORLD_NAMES[w.id] }))}
            />
            <Options<ResolvedAppearance>
              label="Appearance"
              value={appearance}
              onChange={(id) => update({ appearance: id })}
              options={(['light', 'dark'] as const).map((id) => ({
                id,
                label: id === 'light' ? 'Light' : 'Dark',
                disabled: !definition.appearances.includes(id),
              }))}
            />
          </>
        )}
        <Options<Locale>
          label="Language"
          value={locale}
          onChange={(id) => update({ locale: id })}
          options={LOCALES.map((id) => ({ id, label: LOCALE_CONFIG[id].label, lang: LOCALE_CONFIG[id].htmlLang }))}
        />
        <p aria-live="polite" className="type-ui-body pt-1">
          {SCRIPT_NOTES[locale]}.{' '}
          {picked.view === 'compare'
            ? `Every preview shows its own world. Measured with the site in ${WORLD_NAMES[site.world]}.`
            : sameAsSite
              ? 'The same world as the site, so every rule applies as it does on a page.'
              : `Rules that style the whole page, such as links in prose and text selection, are still those of ${WORLD_NAMES[site.world]}, the site's world.`}
        </p>
      </div>

      {picked.view === 'detail' && !sameAsSite && site.world !== 'original' && <LeakNotice siteWorld={site.world} />}

      {picked.view === 'detail' ? (
        <Detail
          world={world}
          appearance={appearance}
          locale={locale}
          stress={stress[locale]}
          siteWorld={site.world}
          elsewhere={!sameAsSite || appearance !== site.resolvedAppearance}
        />
      ) : (
        <Compare locale={locale} stress={stress[locale]} siteWorld={site.world} />
      )}
    </div>
  );
}
