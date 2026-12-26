'use client';

import React, { useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Button, ButtonIcon, Segmented, Slider } from '@/design-system';
import { simulatorCopy } from '@/content/portfolio/healthcare-prioritization/demo';
import { localize } from '@/content/schema';
import BacklogItem from './healthcare-simulator/BacklogItem';
import { ShareBar, Swatch } from './healthcare-simulator/ShareBar';
import {
  CRITERIA,
  EQUAL_WEIGHTS,
  PRESET_IDS,
  PRESETS,
  WEIGHT,
  presetOf,
  rank,
  sharesOf,
  type Criterion,
  type PresetId,
  type Weights,
} from './healthcare-simulator/model';
import type { DemoProps } from './index';

/**
 * A backlog ranked by four strategic weights.
 *
 * The visitor sets how much each goal matters next to the others; the weights
 * are normalised to whole shares of 100%, and those shares are the ones used
 * in every score below them.
 */
export default function HealthcareSimulator({ locale }: DemoProps) {
  const copy = localize(simulatorCopy, locale);
  const still = useReducedMotion() ?? false;
  const [weights, setWeights] = useState<Weights>(PRESETS.balanced);
  // The visitor's own mix is kept while they look at a preset. Until they
  // make one it is four equal weights.
  const [own, setOwn] = useState<Weights>(EQUAL_WEIGHTS);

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
  const percent = (value: number) => copy.percent.replace('{n}', String(value));

  const setWeight = (criterion: Criterion, value: number) => {
    const next = { ...weights, [criterion]: value };
    setWeights(next);
    if (!presetOf(next)) setOwn(next);
  };

  const reset = () => {
    setWeights(PRESETS.balanced);
    setOwn(EQUAL_WEIGHTS);
  };

  const options = [...PRESET_IDS, 'own' as const].map((value) => ({ value, label: copy.presets[value] }));

  return (
    <div className="space-y-8">
      <Segmented<PresetId | 'own'>
        label={copy.presetsLabel}
        options={options}
        value={presetOf(weights) ?? 'own'}
        onChange={(value) => setWeights(value === 'own' ? own : PRESETS[value])}
      />

      <div className="grid gap-8 @4xl/demo:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]">
        {/* Beside the list the weights stay in view while it is read. */}
        <div className="space-y-5 self-start @4xl/demo:sticky @4xl/demo:top-24">
          <div className="space-y-1">
            <h4 className="type-ui-title text-[var(--foreground)]">{copy.weightsTitle}</h4>
            <p className="type-ui-body text-[var(--muted-foreground)]">{copy.weightsHint}</p>
          </div>

          <div className="space-y-2">
            <ShareBar parts={shares} className="h-4" />
            <p className="flex items-baseline justify-between gap-3 type-ui-label font-semibold text-[var(--foreground)]">
              <span>{copy.total}</span>
              <span data-total dir="ltr" className="type-ui-data">
                {percent(CRITERIA.reduce((sum, key) => sum + shares[key], 0))}
              </span>
            </p>
          </div>

          <div className="space-y-2">
            {CRITERIA.map((criterion) => (
              <div key={criterion} className="flex gap-2.5">
                <Swatch criterion={criterion} className="mt-1" />
                <Slider
                  label={copy.criteria[criterion].label}
                  value={weights[criterion]}
                  min={WEIGHT.min}
                  max={WEIGHT.max}
                  step={WEIGHT.step}
                  valueText={percent(shares[criterion])}
                  onChange={(value) => setWeight(criterion, value)}
                  className="min-w-0 flex-1"
                />
              </div>
            ))}
          </div>

          {/* The list may be out of view on a phone, so its order is also said here. */}
          <p role="status" className="type-ui-body text-[var(--foreground)]">
            {copy.orderNow.replace(
              '{items}',
              ranked.map((item) => copy.items[item.id].short).join(copy.separator)
            )}
          </p>

          <Button
            type="button"
            variant="tertiary"
            size="sm"
            className="border border-[var(--border-strong)]"
            onClick={reset}
            leftIcon={<ButtonIcon name="replay" buttonSize="sm" />}
          >
            {copy.reset}
          </Button>
        </div>

        <div className="min-w-0 space-y-4">
          <div className="space-y-1">
            <h4 className="type-ui-title text-[var(--foreground)]">{copy.backlogTitle}</h4>
            <p className="type-ui-body text-[var(--muted-foreground)]">{copy.backlogHint}</p>
          </div>
          <ol className="space-y-3">
            {ranked.map((item, index) => (
              <BacklogItem
                key={item.id}
                item={item}
                place={index + 1}
                count={ranked.length}
                shares={shares}
                copy={copy}
                points={points}
                still={still}
              />
            ))}
          </ol>
        </div>
      </div>

      <p className="type-ui-body measure-reading text-[var(--muted-foreground)]">{copy.note}</p>
    </div>
  );
}
