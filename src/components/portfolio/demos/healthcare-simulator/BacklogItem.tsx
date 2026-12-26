import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { transition } from '@/design-system';
import type { SimulatorCopy } from '@/content/portfolio/healthcare-prioritization/demo';
import { PlusMinus } from '../parts';
import { COMMITTED, CRITERIA, type Criterion, type RankedItem, type Weights } from './model';

interface BacklogItemProps {
  item: RankedItem;
  place: number;
  /** How many items there are, to know which one is last. */
  count: number;
  shares: Weights;
  /** The goal whose slider was used last. Its part of every bar stands out. */
  held: Criterion;
  copy: SimulatorCopy;
  /** Writes tenths of a point as a number with one decimal. */
  points: (tenths: number) => string;
  open: boolean;
  onToggle: () => void;
  still: boolean;
}

/** Why the item is where it is, from its largest gain and loss against the average item. */
function reasonFor({ item, place, count, copy, points }: Pick<BacklogItemProps, 'item' | 'place' | 'count' | 'copy' | 'points'>): string {
  const template =
    place === 1 ? copy.reason.first : place === count ? copy.reason.last : copy.reason.middle;
  return template
    .replace('{gain}', copy.criteria[item.gain.criterion].inline)
    .replace('{up}', points(Math.abs(item.gain.gap)))
    .replace('{loss}', copy.criteria[item.loss.criterion].inline)
    .replace('{down}', points(Math.abs(item.loss.gap)));
}

/**
 * One item: its score, and under its name a rod as long as that score, made of
 * the four parts it adds up from. The rod is solid while the item is in the
 * quarter and a thin line while it waits. It opens to show the parts in figures.
 */
export default function BacklogItem({ item, place, count, shares, held, copy, points, open, onToggle, still }: BacklogItemProps) {
  const text = copy.items[item.id];
  const committed = place <= COMMITTED;
  const panelId = useId();

  return (
    <motion.li layout={still ? false : 'position'} transition={transition.enter} data-item={item.id}>
      {/* eslint-disable-next-line design-system/no-raw-html-elements -- a full-width row, not a button shape */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={onToggle}
        className="group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-end gap-x-5 py-3.5 text-start @2xl/demo:gap-x-8"
      >
        <span className="block min-w-0">
          <span
            className={`block type-lead underline decoration-transparent decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-current ${
              committed ? '' : 'text-quiet'
            }`}
          >
            {text.title}
          </span>
          <span className="block type-body-sm text-quiet">
            {text.stakeholder}
            {copy.separator}
            {copy.effort[item.effort]}
            {item.moved !== 0 && (
              <>
                {'. '}
                <span data-moved={item.moved} className="font-semibold text-foreground">
                  {(item.moved > 0 ? copy.up : copy.down)[Math.abs(item.moved) - 1]}
                </span>
              </>
            )}
          </span>
          <span className="sr-only">. {committed ? copy.commit : copy.defer}.</span>
          <span aria-hidden="true" className="rod mt-2" data-bar={committed ? 'now' : 'next'} data-open={committed ? undefined : ''}>
            {CRITERIA.map((criterion) => (
              <span
                key={criterion}
                className="rod-piece"
                data-held={criterion === held || undefined}
                style={{ inlineSize: `${item.points[criterion] / 10}%` }}
              />
            ))}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-3 @2xl/demo:gap-4">
          <span className="sr-only">{copy.score}: </span>
          <span data-score dir="ltr" className={`min-w-[3.25rem] text-end type-h3 nums-tabular @2xl/demo:min-w-[4.25rem] ${committed ? '' : 'text-quiet'}`}>
            {points(item.score)}
          </span>
          <PlusMinus open={open} />
        </span>
      </button>

      {open && (
        <div id={panelId} className="space-y-5 pt-2 pb-7">
          <p className="type-body measure-reading">{text.text}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 @2xl/demo:grid-cols-4">
            {CRITERIA.map((criterion) => (
              <div key={criterion} className="flex flex-col justify-end gap-0.5">
                <dt className="type-body-sm text-quiet">{copy.criteria[criterion].label}</dt>
                <dd dir="ltr" className="type-body-sm nums-tabular rtl:text-end">
                  <span data-points={criterion} className={`type-lead ${criterion === held ? 'font-semibold text-[var(--primary)]' : ''}`}>
                    {points(item.points[criterion])}
                  </span>{' '}
                  <span className="text-quiet">/ {shares[criterion]}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p data-reason className="type-body measure-reading">
            {reasonFor({ item, place, count, copy, points })}
          </p>
        </div>
      )}
    </motion.li>
  );
}
