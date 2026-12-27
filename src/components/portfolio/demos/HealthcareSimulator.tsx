'use client';

import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Segmented, Slider, transition } from '@/design-system';
import { simulatorCopy, type SimulatorCopy } from '@/content/portfolio/healthcare-prioritization/demo';
import { localize } from '@/content/schema';
import BacklogItem from './healthcare-simulator/BacklogItem';
import {
  COMMITTED,
  CRITERIA,
  EQUAL_WEIGHTS,
  PRESET_IDS,
  PRESETS,
  WEIGHT,
  presetOf,
  rank,
  sharesOf,
  type Criterion,
  type ItemId,
  type PresetId,
  type RankedItem,
  type Weights,
} from './healthcare-simulator/model';
import Bench from './Bench';
import { GroupHead, Scale } from './parts';
import type { DemoProps } from './index';

/** The result in words: what comes first, why, and what the weights changed. */
function resultOf(ranked: RankedItem[], copy: SimulatorCopy, points: (tenths: number) => string, locale: string) {
  const list = new Intl.ListFormat(locale, { type: 'conjunction' });
  const titles = (items: RankedItem[]) => list.format(items.map((item) => copy.items[item.id].title));
  // `moved` counts from the balanced order, so it also gives the place an item had there.
  const placeWas = (item: RankedItem) => ranked.indexOf(item) + item.moved;

  const [first] = ranked;
  const best = CRITERIA.reduce((most, key) => (first.points[key] > first.points[most] ? key : most));
  const now = ranked.slice(0, COMMITTED);
  const next = ranked.slice(COMMITTED);
  const into = now.filter((item) => placeWas(item) >= COMMITTED);
  const out = next.filter((item) => placeWas(item) < COMMITTED);

  return {
    first: copy.result.first.replace('{item}', copy.items[first.id].title),
    why: copy.result.why
      .replace('{goal}', copy.criteria[best].label)
      .replace('{points}', points(first.points[best]))
      .replace('{score}', points(first.score)),
    change: into.length
      ? copy.result.swaps.replace('{into}', titles(into)).replace('{out}', titles(out))
      : ranked.every((item) => item.moved === 0)
        ? copy.result.waits.replace('{items}', titles(next))
        : copy.result.reorders,
  };
}

/**
 * A backlog ranked by four strategic weights.
 *
 * The visitor sets how much each goal matters next to the others; the weights
 * are normalised to whole shares of 100%, and those shares are the ones used
 * in every score beside them.
 */
export default function HealthcareSimulator({ locale }: DemoProps) {
  const copy = localize(simulatorCopy, locale);
  const still = useReducedMotion() ?? false;
  const [weights, setWeights] = useState<Weights>(PRESETS.balanced);
  // The visitor's own mix is kept while they look at a preset. Until they
  // make one it is four equal weights.
  const [own, setOwn] = useState<Weights>(EQUAL_WEIGHTS);
  const [opened, setOpened] = useState<ItemId | null>(null);
  // The slider that was used last. Its goal is the one that stands out in every score.
  const [held, setHeld] = useState<Criterion>('safety');

  const shares = useMemo(() => sharesOf(weights), [weights]);
  const ranked = useMemo(() => rank(shares), [shares]);

  const points = useMemo(() => {
    // Arabic keeps Western numerals, as on the rest of the site.
    const format = new Intl.NumberFormat(locale === 'fi' ? 'fi-FI' : 'en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
    return (tenths: number) => format.format(tenths / 10);
  }, [locale]);

  const setWeight = (criterion: Criterion, value: number) => {
    const next = { ...weights, [criterion]: value };
    setWeights(next);
    if (!presetOf(next)) setOwn(next);
  };

  const options = [...PRESET_IDS, 'own' as const].map((value) => ({ value, label: copy.presets[value] }));
  // The copy a study falls back to is English, and so are its lists.
  const result = resultOf(ranked, copy, points, copy === simulatorCopy.en ? 'en' : locale);

  const row = (item: RankedItem, index: number) => (
    <BacklogItem
      key={item.id}
      item={item}
      place={index + 1}
      count={ranked.length}
      shares={shares}
      held={held}
      copy={copy}
      points={points}
      open={opened === item.id}
      onToggle={() => setOpened(opened === item.id ? null : item.id)}
      still={still}
    />
  );

  return (
    <Bench
      note={
        <>
          <p>{copy.backlogHint}</p>
          <p>{copy.note}</p>
        </>
      }
    >
      <Segmented<PresetId | 'own'>
        size="lg"
        label={copy.presetsLabel}
        options={options}
        value={presetOf(weights) ?? 'own'}
        onChange={(value) => setWeights(value === 'own' ? own : PRESETS[value])}
      />

      <div className="mt-6 grid gap-x-16 gap-y-10 @4xl/demo:mt-9 @4xl/demo:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        <div className="space-y-4">
          {CRITERIA.map((criterion) => (
            <div
              key={criterion}
              className={criterion === held ? 'held' : 'unheld'}
              onFocus={() => setHeld(criterion)}
              onPointerDown={() => setHeld(criterion)}
            >
              <Slider
                size="lg"
                label={copy.criteria[criterion].label}
                value={weights[criterion]}
                min={WEIGHT.min}
                max={WEIGHT.max}
                step={WEIGHT.step}
                valueText={copy.percent.replace('{n}', String(shares[criterion]))}
                onChange={(value) => setWeight(criterion, value)}
              />
            </div>
          ))}
          <p className="type-body-sm text-quiet">{copy.weightsHint}</p>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <GroupHead as="p">{copy.quarter.now}</GroupHead>
            <p className="type-body-sm text-quiet">{copy.held.replace('{goal}', copy.criteria[held].inline)}</p>
          </div>
          <Scale max={100} step={5} major={25} className="mt-3 me-[6.5rem] @2xl/demo:me-[8.5rem]" />
          {/* One list, so an item that changes places keeps its row and slides to the new one. */}
          <ol aria-label={copy.backlogTitle}>
            {ranked.slice(0, COMMITTED).map(row)}
            <motion.li key="next" layout={still ? false : 'position'} transition={transition.enter} aria-hidden="true">
              <GroupHead as="div" className="pt-8 pb-1">
                {copy.quarter.next}
              </GroupHead>
            </motion.li>
            {ranked.slice(COMMITTED).map((item, index) => row(item, index + COMMITTED))}
          </ol>
        </div>
      </div>

      <p role="status" className="mt-9 grid gap-x-16 gap-y-2 @4xl/demo:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        <strong className="type-ui-title">{result.first}</strong>
        <span className="type-lead">
          {' '}
          {result.why} {result.change}
        </span>
      </p>
    </Bench>
  );
}
