'use client';

import React, { useCallback, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import Prose from '@/components/ui/Prose';
import { TEXT_VARIANTS, type TextVariant } from '@/components/ui/Text';
import type { Locale } from '@/i18n';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import WorldScope from '../shared/WorldScope';
import type { StressCopy } from './copy';
import { ROLES, ROWS, measureCard, type CardResult } from './compare-measure';
import { EDITORIAL, PROSE } from './samples';
import { COMBINATIONS, PhoneColumn, SectionTitle, Verdict, WORLD_NAMES, useMeasure } from './shared';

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
      <figcaption className="type-h4">
        {WORLD_NAMES[world]}, {appearance}
      </figcaption>
      <WorldScope world={world} appearance={appearance} locale={locale} className="space-y-4 border border-foreground bg-background p-5 text-foreground">
        <p className="type-kicker" data-probe="kicker">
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
            <div data-fit="hero" className="type-statement">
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
    <p className="type-reading measure-reading rule-t-strong mb-10 pt-4">
      The site is in {WORLD_NAMES[siteWorld]}. Some of its rules reach the previews of other worlds, so those previews and
      their numbers are not exact. Switch the site to {WORLD_NAMES.original} to see every world as it really is.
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
    <div className="space-y-24">
      <section>
        <SectionTitle title="Every world">
          In the language chosen above. The table under the previews is measured from them.
        </SectionTitle>
        {siteWorld !== 'original' && <LeakNotice siteWorld={siteWorld} />}
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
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
        <SectionTitle title="What the previews measure">
          ✓ passes, ✕ fails, quiet text is information. Rules that style the whole page follow the site&apos;s world (
          {WORLD_NAMES[siteWorld]}), so a cell marked † is only exact with the site in the world of its column.
        </SectionTitle>
        <div className="rule-t-strong overflow-x-auto">
          <table className="type-ui-meta w-full min-w-[88rem] border-collapse text-start">
            <thead>
              <tr className="rule-b">
                <th scope="col" className="min-w-48 py-3 pe-5 text-start align-bottom">
                  Check
                </th>
                {COMBINATIONS.map(({ world, appearance, key }) => (
                  <th key={key} scope="col" className="py-3 pe-5 text-start align-bottom font-semibold">
                    {WORLD_NAMES[world]}, {appearance}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="align-top [&:not(:last-child)]:rule-b">
                  <th scope="row" className="py-3 pe-5 text-start font-normal">
                    <div className="font-semibold">{row.label}</div>
                    {row.note && <div className="text-quiet">{row.note}</div>}
                  </th>
                  {COMBINATIONS.map(({ world, key }) => {
                    const result = results[key];
                    const cell = result ? row.cell(result, world === siteWorld) : null;
                    return (
                      <td key={key} className="nums-tabular py-3 pe-5" data-check={`${row.label}|${key}`}>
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
