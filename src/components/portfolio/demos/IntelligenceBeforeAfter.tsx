'use client';

import React, { useState } from 'react';
import { LiveRegion, Segmented, Slider } from '@/design-system';
import {
  demoText,
  REPORTS,
  tasks,
  type Side,
  type View,
} from '@/content/portfolio/intelligence-by-design/demo';
import { SourceTag } from '../MetricBlock';
import Bench from './Bench';
import { Figure, Scale } from './parts';
import type { DemoProps } from './index';

/**
 * One report before and after, task by task, as paired bars, and what the
 * difference adds up to in a month.
 *
 * Every bar is drawn on one scale, the length of the whole manual workflow,
 * so the three tasks and their total can be compared by eye. The scale stays
 * the same in every view; only the bars that are shown change. An outline is
 * the manual way, the solid bar in the accent is what the embedded AI leaves
 * to do.
 */

const SIDES: Side[] = ['before', 'after'];

/** Words, a length, a figure: three columns, and on a small screen the words go on a line of their own. */
const LINE =
  'grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-x-4 gap-y-0.5 @3xl/demo:grid-cols-[19rem_minmax(0,1fr)_7rem] @3xl/demo:gap-x-6';

const sum = (side: Side) => tasks.reduce((total, task) => total + task[side], 0);
const TOTAL = { before: sum('before'), after: sum('after') };

export default function IntelligenceBeforeAfter({ locale }: DemoProps) {
  const { text, minutes, duration, change, perReport, monthResult } = demoText(locale);
  const [view, setView] = useState<View>('both');
  const [reports, setReports] = useState(REPORTS.start);
  // The result of the last change, for screen readers. Nothing is said on load.
  const [announcement, say] = useState('');

  const shown = SIDES.filter((side) => view === 'both' || view === side);
  const month = { before: TOTAL.before * reports, after: TOTAL.after * reports };

  const rows = [
    ...tasks.map((task) => ({ ...text.tasks[task.id], key: task.id as string, time: task, isTotal: false })),
    { ...text.total, key: 'total', time: TOTAL, isTotal: true },
  ];

  const figures = [
    { key: 'before', label: text.sides.before, value: month.before, each: TOTAL.before },
    { key: 'after', label: text.sides.after, value: month.after, each: TOTAL.after },
    { key: 'difference', label: text.difference, value: month.before - month.after, each: TOTAL.before - TOTAL.after },
  ];

  return (
    <Bench note={<p>{text.source}</p>}>
      <LiveRegion message={announcement} />

      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h4 className="type-h3">{text.chartTitle}</h4>
            <SourceTag source="illustrative" className="text-quiet" />
          </div>
          <Segmented
            size="lg"
            label={text.viewLabel}
            value={view}
            onChange={(next) => {
              setView(next);
              say(text.shown[next]);
            }}
            options={[
              { value: 'before', label: text.views.before },
              { value: 'after', label: text.views.after },
              { value: 'both', label: text.views.both },
            ]}
          />
        </div>

        {/* What every bar is read against: minutes, up to the length of the manual workflow. */}
        <div className={`${LINE} mt-6`} aria-hidden="true">
          <span className="hidden @3xl/demo:block" />
          <Scale max={TOTAL.before} step={5} major={25} />
        </div>

        <ul className="space-y-8">
          {rows.map((row) => (
            <li key={row.key} data-task={row.key} className={row.isTotal ? 'pt-5' : undefined}>
              <div className="flex items-baseline justify-between gap-4 @3xl/demo:justify-start">
                <h5 className="type-lead font-semibold">{row.title}</h5>
                {view === 'both' && (
                  <span data-change className="shrink-0 type-body-sm nums-tabular text-quiet" dir="ltr">
                    {change(row.time.before, row.time.after)}
                  </span>
                )}
              </div>
              <ul className="mt-1.5 space-y-2 @3xl/demo:space-y-0.5">
                {shown.map((side) => (
                  <li key={side} data-side={side} className={LINE}>
                    <span className="col-span-full type-body-sm @3xl/demo:col-auto">
                      <span className="font-semibold">{text.sides[side]}</span>
                      {': '}
                      {row[side]}
                    </span>
                    <span aria-hidden="true" className="rod" data-outline={side === 'before' ? '' : undefined}>
                      <span
                        className="rod-piece"
                        data-held={side === 'after' || undefined}
                        style={{ inlineSize: `${(row.time[side] / TOTAL.before) * 100}%` }}
                      />
                    </span>
                    <span
                      className={`text-end nums-tabular whitespace-nowrap ${row.isTotal ? 'type-h3' : 'type-lead'} ${
                        side === 'after' ? 'text-[var(--primary)]' : ''
                      }`}
                    >
                      {minutes(row.time[side])}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16">
        <div className="grid grid-cols-1 gap-x-16 gap-y-5 @3xl/demo:grid-cols-2 @3xl/demo:items-start">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h4 className="type-h3">{text.monthTitle}</h4>
            <SourceTag source="illustrative" className="text-quiet" />
          </div>
          <div className="unheld">
            <Slider
              size="lg"
              label={text.reportsLabel}
              value={reports}
              min={REPORTS.min}
              max={REPORTS.max}
              onChange={(next) => {
                setReports(next);
                say(monthResult(next, TOTAL.before * next, TOTAL.after * next));
              }}
              helperText={text.reportsHint}
            />
          </div>
        </div>
        <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 @2xl/demo:grid-cols-3">
          {figures.map((figure) => (
            <Figure
              key={figure.key}
              data-month={figure.key}
              label={figure.label}
              value={duration(figure.value)}
              note={perReport(figure.each)}
              marked={figure.key === 'difference'}
            />
          ))}
        </dl>
      </div>
    </Bench>
  );
}
