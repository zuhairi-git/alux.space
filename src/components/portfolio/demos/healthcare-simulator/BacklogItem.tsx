import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { transition } from '@/design-system';
import type { SimulatorCopy } from '@/content/portfolio/healthcare-prioritization/demo';
import { PlusMinus } from '../parts';
import { COMMITTED, CRITERIA, type RankedItem, type Weights } from './model';

interface BacklogItemProps {
  item: RankedItem;
  place: number;
  /** How many items there are, to know which one is last. */
  count: number;
  shares: Weights;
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
 * One item: a bar as long as its score, highlighted while the item is in the
 * quarter and grey while it waits. It opens to show where the points come from.
 */
export default function BacklogItem({ item, place, count, shares, copy, points, open, onToggle, still }: BacklogItemProps) {
  const text = copy.items[item.id];
  const committed = place <= COMMITTED;
  const panelId = useId();
  const bar = { inlineSize: `calc((100% - var(--score-room)) * ${item.score / 1000})` };

  return (
    <motion.li layout={still ? false : 'position'} transition={transition.enter} data-item={item.id}>
      {/* eslint-disable-next-line design-system/no-raw-html-elements -- a full-width row, not a button shape */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={onToggle}
        className="group relative flex min-h-[5.5rem] w-full cursor-pointer items-center py-[3px] text-start [--score-room:4.75rem] @2xl/demo:[--score-room:7rem]"
      >
        <span
          aria-hidden="true"
          data-bar={committed ? 'now' : 'next'}
          className={`absolute inset-y-[3px] start-0 transition-[inline-size,background-color] duration-500 ease-out motion-reduce:transition-none ${
            committed ? 'bg-mark' : 'bg-fill'
          }`}
          style={bar}
        />
        {/* On the highlighter the words keep to the bar: on dark paper ink would vanish beside it. */}
        <span
          className={`relative block min-w-0 py-3 ps-3 pe-2 ${committed ? 'text-mark-ink' : 'flex-1'}`}
          style={committed ? bar : undefined}
        >
          <span
            className={`block type-lead underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-current ${
              committed ? 'font-semibold' : ''
            }`}
          >
            {text.title}
          </span>
          <span className="block type-body-sm">
            {text.stakeholder}
            {copy.separator}
            {copy.effort[item.effort]}
            {item.moved !== 0 && (
              <>
                {'. '}
                <span data-moved={item.moved} className="font-semibold">
                  {(item.moved > 0 ? copy.up : copy.down)[Math.abs(item.moved) - 1]}
                </span>
              </>
            )}
          </span>
          <span className="sr-only">. {committed ? copy.commit : copy.defer}.</span>
        </span>
        <span className="relative ms-auto flex shrink-0 items-center gap-3">
          <span className="sr-only">{copy.score}: </span>
          <span
            data-score
            dir="ltr"
            className={`type-h3 nums-tabular @2xl/demo:type-ui-metric ${committed ? '' : 'font-normal!'}`}
          >
            {points(item.score)}
          </span>
          <PlusMinus open={open} />
        </span>
      </button>

      {open && (
        <div id={panelId} className="space-y-4 pt-4 pb-6 ps-3">
          <p className="type-body measure-reading">{text.text}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 @2xl/demo:grid-cols-4">
            {CRITERIA.map((criterion) => (
              <div key={criterion} className="rule-t flex flex-col justify-between gap-1 pt-2">
                <dt className="type-body-sm text-quiet">{copy.criteria[criterion].label}</dt>
                <dd dir="ltr" className="type-body-sm nums-tabular rtl:text-end">
                  <span data-points={criterion} className="type-lead font-semibold">
                    {points(item.points[criterion])}
                  </span>{' '}
                  / {shares[criterion]}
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
