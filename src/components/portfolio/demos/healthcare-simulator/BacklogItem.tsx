import React from 'react';
import { motion } from 'framer-motion';
import { Icon, transition } from '@/design-system';
import type { SimulatorCopy } from '@/content/portfolio/healthcare-prioritization/demo';
import { COMMITTED, CRITERIA, type RankedItem, type Weights } from './model';
import { ShareBar, Swatch } from './ShareBar';

interface BacklogItemProps {
  item: RankedItem;
  place: number;
  /** How many items there are, to know which one is last. */
  count: number;
  shares: Weights;
  copy: SimulatorCopy;
  /** Writes tenths of a point as a number with one decimal. */
  points: (tenths: number) => string;
  still: boolean;
}

/** Why the item is where it is, from its largest gain and loss against the average item. */
function reasonFor({ item, place, count, copy, points }: Omit<BacklogItemProps, 'shares' | 'still'>): string {
  const template =
    place === 1 ? copy.reason.first : place === count ? copy.reason.last : copy.reason.middle;
  return template
    .replace('{gain}', copy.criteria[item.gain.criterion].inline)
    .replace('{up}', points(Math.abs(item.gain.gap)))
    .replace('{loss}', copy.criteria[item.loss.criterion].inline)
    .replace('{down}', points(Math.abs(item.loss.gap)));
}

const CHIP = 'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 type-ui-meta font-semibold';

function MovedChip({ moved, copy }: { moved: number; copy: SimulatorCopy }) {
  if (moved === 0) return null;
  const up = moved > 0;
  return (
    <span
      data-moved={moved}
      className={`${CHIP} ${
        up
          ? 'border-[var(--project-rule)] bg-[var(--project-tint)] text-[var(--project-accent)]'
          : 'border-[var(--border-strong)] text-[var(--muted-foreground)]'
      }`}
    >
      <Icon name={up ? 'expand_less' : 'expand_more'} size="xs" />
      {(up ? copy.up : copy.down)[Math.abs(moved) - 1]}
    </span>
  );
}

export default function BacklogItem({ item, place, count, shares, copy, points, still }: BacklogItemProps) {
  const text = copy.items[item.id];
  const committed = place <= COMMITTED;
  const bar = Object.fromEntries(CRITERIA.map((key) => [key, item.points[key] / 10])) as Weights;

  return (
    <motion.li
      layout={still ? false : 'position'}
      transition={transition.snap}
      data-item={item.id}
      className={`rounded-2xl border p-4 @2xl/demo:p-5 space-y-3 ${
        committed ? 'surface-elevated border-[var(--project-rule)]' : 'border-[var(--border-subtle)] bg-[var(--surface-1)]'
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`flex size-8 shrink-0 items-center justify-center rounded-full type-ui-data ${
            committed
              ? 'bg-[var(--project-accent)] text-[var(--project-accent-contrast)]'
              : 'bg-[var(--surface-2)] text-[var(--foreground)]'
          }`}
        >
          {place}
        </span>
        <div className="min-w-0 flex-1 space-y-2 pt-1">
          <h5 className="type-ui-heading text-[var(--foreground)]">{text.title}</h5>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`${CHIP} ${
                committed
                  ? 'border-[var(--color-success-border)] bg-[var(--color-success-bg)] text-[var(--color-success)]'
                  : 'border-[var(--border-strong)] text-[var(--muted-foreground)]'
              }`}
            >
              <Icon name={committed ? 'check' : 'schedule'} size="xs" />
              {committed ? copy.commit : copy.defer}
            </span>
            <MovedChip moved={item.moved} copy={copy} />
            <span className="type-ui-label text-[var(--muted-foreground)]">
              {text.stakeholder} <span className="whitespace-nowrap">· {copy.effort[item.effort]}</span>
            </span>
          </div>
        </div>
        <p className="shrink-0 text-end">
          <span className="block type-ui-meta text-[var(--muted-foreground)]">{copy.score}</span>
          <span data-score className="type-ui-metric text-[var(--foreground)]" dir="ltr">
            {points(item.score)}
          </span>
        </p>
      </div>

      <p className="type-ui-body text-[var(--muted-foreground)]">{text.text}</p>

      <ShareBar parts={bar} className="h-3" />

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2 @2xl/demo:grid-cols-4">
        {CRITERIA.map((criterion) => (
          <div key={criterion}>
            <dt className="flex items-center gap-1.5 type-ui-meta text-[var(--muted-foreground)]">
              <Swatch criterion={criterion} />
              {copy.criteria[criterion].short}
            </dt>
            <dd className="ps-4 type-ui-label nums-tabular text-[var(--muted-foreground)]">
              <span dir="ltr" className="inline-block">
                <span data-points={criterion} className="font-semibold text-[var(--foreground)]">
                  {points(item.points[criterion])}
                </span>{' '}
                / {shares[criterion]}
              </span>
            </dd>
          </div>
        ))}
      </dl>

      <p data-reason className="type-ui-body text-[var(--foreground)]">
        {reasonFor({ item, place, count, copy, points })}
      </p>
    </motion.li>
  );
}
