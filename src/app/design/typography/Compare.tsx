'use client';

import React, { useCallback, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import Prose from '@/components/ui/Prose';
import { TEXT_VARIANTS, type TextVariant } from '@/components/ui/Text';
import type { Locale } from '@/i18n';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import type { StressCopy } from './copy';
import { ROLES, ROWS, measureCard, type CardResult } from './compare-measure';
import { EDITORIAL, PROSE } from './samples';
import { COMBINATIONS, PhoneColumn, SectionTitle, Verdict, WORLD_NAMES, WorldScope, useMeasure } from './shared';

/**
 * All worlds side by side: one scoped preview per world and appearance, and a
 * table of what each preview measures (compare-measure.ts).
 */

function WorldCard({
  world,
  appearance,
  locale,
  stress,
  measureKey,
  onResult,
}: {
  world: WorldId;
  appearance: ResolvedAppearance;
  locale: Locale;
  stress: StressCopy;
  measureKey: string;
  onResult: (key: string, result: CardResult) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const key = `${world}-${appearance}`;
  const prose = PROSE[locale];
  const sample = (variant: TextVariant) => EDITORIAL.find((row) => row.variant === variant)?.sample[locale] ?? '';
  const word = stress.words[0]?.text ?? '';

  useMeasure(
    ref,
    async (root) => {
      const card = root.querySelector<HTMLElement>('.world-scope');
      if (!card) return null;
      const result = await measureCard(card);
      onResult(key, result);
      return result;
    },
    `${measureKey}|${key}`
  );

  return (
    <figure ref={ref} className="space-y-2">
      <figcaption className="type-ui-label flex items-baseline justify-between gap-3">
        <span>{WORLD_NAMES[world]}</span>
        <span className="type-ui-meta text-[var(--muted-foreground)]">{appearance === 'light' ? 'Light' : 'Dark'}</span>
      </figcaption>
      <WorldScope world={world} appearance={appearance} locale={locale} className="space-y-4 rounded-2xl p-5">
        <p className="editorial-kicker" data-probe="kicker">
          {sample('kicker')}
        </p>
        <div className="type-h2" data-probe="headline">
          {sample('display')}
        </div>
        <p className="type-body" data-probe="body">
          {sample('body')}
        </p>
        <Prose unbounded>
          <p>
            {prose.beforeLink}
            <a href="#compare-table" data-probe="link">
              {prose.link}
            </a>
            {prose.afterLink}
          </p>
        </Prose>
        <div className="type-body flex flex-wrap gap-3">
          <Button size="md" data-probe="primary">
            {stress.button.text}
          </Button>
          <Button size="md" variant="secondary" data-probe="secondary">
            {sample('kicker')}
          </Button>
        </div>
        <div hidden>
          {ROLES.map((role) => (
            <span key={role} data-role={role} className={TEXT_VARIANTS[role].cls}>
              Aa
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="pointer-events-none invisible absolute start-0 top-0">
          <PhoneColumn refreshKey={`${measureKey}|${key}`}>
            <div data-fit="hero" className="type-display">
              {stress.hero.text}
            </div>
            {(['display', 'h1', 'h2'] as const).map((role) => (
              <div key={role} data-fit={`word-${role}`} className={TEXT_VARIANTS[role].cls}>
                {word}
              </div>
            ))}
          </PhoneColumn>
        </div>
      </WorldScope>
    </figure>
  );
}

/** Shown when the page's own world can bleed into the scoped previews. */
export function LeakNotice({ siteWorld }: { siteWorld: WorldId }) {
  return (
    <p className="type-ui-body mb-6 rounded-2xl border border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] p-4">
      The site is in {WORLD_NAMES[siteWorld]}. Its type tokens and component rules reach previews of other worlds (in
      Multiverse: the kicker box and the heading shadow; in Original and Nebula previews, even the heading face), so
      those previews and their numbers are not exact. Switch the site to Original to see every world as it really is
      (TYPOGRAPHY_PLAN.md, Phase 0 finding F2).
    </p>
  );
}

export default function Compare({
  locale,
  stress,
  siteWorld,
}: {
  locale: Locale;
  stress: StressCopy;
  siteWorld: WorldId;
}) {
  const [results, setResults] = useState<Record<string, CardResult>>({});
  const measureKey = `${locale}|${siteWorld}`;
  const onResult = useCallback((key: string, result: CardResult) => {
    setResults((current) => ({ ...current, [key]: result }));
  }, []);

  return (
    <div className="space-y-16">
      <section>
        <SectionTitle kicker="Compare" title="Every world, side by side">
          Each preview is scoped to its world, the way the World Explorer previews it, in the language chosen above. The
          table under the previews is measured from them.
        </SectionTitle>
        {siteWorld !== 'original' && <LeakNotice siteWorld={siteWorld} />}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {COMBINATIONS.map(({ world, appearance, key }) => (
            <WorldCard
              key={key}
              world={world}
              appearance={appearance}
              locale={locale}
              stress={stress}
              measureKey={measureKey}
              onResult={onResult}
            />
          ))}
        </div>
      </section>

      <section id="compare-table">
        <SectionTitle kicker="Checks" title="What the previews measure">
          ✓ passes, ✕ fails, plain text is information. Thresholds from TYPOGRAPHY_PLAN.md §7. Rules that style the
          whole page follow the site&apos;s world ({WORLD_NAMES[siteWorld]}), so cells marked † are only exact with the
          site in that world.
        </SectionTitle>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
          <table className="type-ui-meta w-full min-w-[72rem] border-collapse text-start">
            <thead>
              <tr className="border-b border-[var(--border-subtle)]">
                <th scope="col" className="w-56 p-3 text-start align-bottom">
                  Check
                </th>
                {COMBINATIONS.map(({ world, appearance, key }) => (
                  <th key={key} scope="col" className="p-3 text-start align-bottom">
                    <div className="type-ui-label">{WORLD_NAMES[world]}</div>
                    <div className="text-[var(--muted-foreground)]">{appearance === 'light' ? 'Light' : 'Dark'}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-b border-[var(--border-subtle)] align-top last:border-b-0">
                  <th scope="row" className="p-3 text-start font-normal">
                    <div className="type-ui-label">{row.label}</div>
                    {row.note && <div className="text-[var(--muted-foreground)]">{row.note}</div>}
                  </th>
                  {COMBINATIONS.map(({ world, key }) => {
                    const result = results[key];
                    const cell = result ? row.cell(result, world === siteWorld) : null;
                    return (
                      <td key={key} className="nums-tabular p-3" data-check={`${row.label}|${key}`}>
                        {cell ? <Verdict pass={cell.pass}>{cell.value}</Verdict> : '…'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
