'use client';

import React, { useEffect, useState } from 'react';
import Text from '@/components/ui/Text';
import Heading from '@/components/ui/Heading';
import { useWorld } from '@/context/WorldContext';
import { LOCALE_CONFIG, i18n, type Locale } from '@/i18n';
import { WORLDS, getWorld, isWorldId } from '@/worlds/registry';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import type { StressCopy } from './copy';
import Detail from './Detail';
import Compare, { LeakNotice } from './Compare';
import { Segmented, WORLD_NAMES } from './shared';

/**
 * Typography specimen.
 *
 * Every type role on the site, in every world and all seven languages, with
 * the values the browser actually computed printed beside each sample. Two
 * views: one world in detail, and all worlds side by side with the checks
 * from TYPOGRAPHY_PLAN.md. The view, world, appearance and language are kept
 * in the URL (?view=compare&world=hextech&appearance=dark&lang=de), so any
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
    <div className="space-y-12 pb-24">
      <header className="space-y-4">
        <Text variant="kicker" tone="primary">
          Foundations
        </Text>
        <Heading level={1}>Typography</Heading>
        <Text variant="lead" tone="muted" measure="lead">
          Every type role on the site, in every world and all seven languages. The figures beside each sample are read
          from the browser, so they are the values in effect at this window width.
        </Text>
        <ul className="grid gap-3 pt-2 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['A size never travels alone', 'Each role sets family, size, line height, tracking and weight together.'],
            ['12px is the floor', 'Nothing on the site is set smaller; 13px in Arabic. Device prototypes follow their platform scale.'],
            ['Arabic has its own values', 'No tracking, no capitals, looser lines and slightly larger small sizes.'],
            ['Design first, accessible always', 'A world keeps its faces; where they strain, the fix keeps the intent (TYPOGRAPHY_PLAN.md).'],
          ].map(([title, body]) => (
            <li key={title} className="surface-panel rounded-2xl p-5">
              <Heading level={2} size="ui-heading">
                {title}
              </Heading>
              <Text variant="body-sm" tone="muted" className="mt-1">
                {body}
              </Text>
            </li>
          ))}
        </ul>
      </header>

      <div className="sticky top-0 z-20 -mx-2 space-y-3 rounded-2xl bg-[var(--background)]/90 px-2 py-3 backdrop-blur">
        <Segmented<View>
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
            <Segmented<WorldId>
              label="World"
              value={world}
              onChange={(id) => update({ world: id })}
              options={WORLDS.map((w) => ({ id: w.id, label: WORLD_NAMES[w.id] }))}
            />
            <Segmented<ResolvedAppearance>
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
        <Segmented<Locale>
          label="Language"
          value={locale}
          onChange={(id) => update({ locale: id })}
          options={LOCALES.map((id) => ({ id, label: LOCALE_CONFIG[id].label, lang: LOCALE_CONFIG[id].htmlLang }))}
        />
        <Text variant="ui-meta" tone="muted" as="p" aria-live="polite">
          {SCRIPT_NOTES[locale]}.{' '}
          {picked.view === 'detail' && !sameAsSite
            ? `Previewed in place: rules that style the whole page (focus rings, links in prose, text selection) show ${WORLD_NAMES[site.world]}, the site's world, not ${WORLD_NAMES[world]}.`
            : picked.view === 'detail'
              ? `Same world as the site: every rule applies as it does on a page.`
              : `Each preview is scoped to its world. Measured with the site in ${WORLD_NAMES[site.world]}.`}
          {locale === 'ar' &&
            ' Arabic samples sit inside this English page, so the rule that removes tracking from Arabic does not reach them, and in a scoped world a few Arabic line heights take the world’s Latin values (Phase 0 findings F3 and F4); Arabic pages are not affected by either.'}
        </Text>
      </div>

      {picked.view === 'detail' && !sameAsSite && site.world !== 'original' && <LeakNotice siteWorld={site.world} />}

      {picked.view === 'detail' ? (
        <Detail
          world={world}
          appearance={appearance}
          locale={locale}
          stress={stress[locale]}
          siteWorld={site.world}
        />
      ) : (
        <Compare locale={locale} stress={stress[locale]} siteWorld={site.world} />
      )}
    </div>
  );
}
