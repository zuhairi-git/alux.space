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
import { Figure, Note } from './parts';
import type { DemoProps } from './index';

/**
 * One report before and after, task by task, as paired bars, and what the
 * difference adds up to in a month.
 *
 * Every bar is drawn on one scale, the length of the whole manual workflow,
 * so the three tasks and their total can be compared by eye. The scale stays
 * the same in every view; only the bars that are shown change. Grey is the
 * manual way, the highlighter is what the embedded AI leaves to do.
 */

const SIDES: Side[] = ['before', 'after'];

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
    <div className="space-y-14">
      <LiveRegion message={announcement} />

      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 pb-4">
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

        <ul>
          {rows.map((row) => (
            <li
              key={row.key}
              data-task={row.key}
              className={`py-5 space-y-3 ${row.isTotal ? 'rule-t-strong' : 'rule-t'}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h5 className="type-lead font-semibold">{row.title}</h5>
                {view === 'both' && (
                  <span data-change className="type-ui-metric shrink-0" dir="ltr">
                    {change(row.time.before, row.time.after)}
                  </span>
                )}
              </div>
              <ul className="space-y-3 @3xl/demo:space-y-1.5">
                {shown.map((side) => (
                  <li
                    key={side}
                    data-side={side}
                    className="grid grid-cols-1 gap-x-6 gap-y-1 @3xl/demo:grid-cols-[19rem_minmax(0,1fr)] @3xl/demo:items-center"
                  >
                    <span className="type-body-sm">
                      <span className="font-semibold">{text.sides[side]}</span>
                      {': '}
                      {row[side]}
                    </span>
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`h-10 shrink-0 transition-[width] duration-500 ease-out motion-reduce:transition-none ${
                          side === 'after' ? 'bg-mark' : 'bg-fill'
                        }`}
                        style={{
                          // The value sits after the bar, so the bar leaves it room.
                          width: `calc((100% - 7.5rem) * ${row.time[side] / TOTAL.before})`,
                        }}
                      />
                      <span
                        className={`type-lead nums-tabular whitespace-nowrap ${side === 'after' ? 'font-semibold' : ''}`}
                      >
                        {minutes(row.time[side])}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <div className="rule-t-strong pt-5">
        <div className="grid grid-cols-1 gap-x-14 gap-y-5 @3xl/demo:grid-cols-2 @3xl/demo:items-start">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h4 className="type-h3">{text.monthTitle}</h4>
            <SourceTag source="illustrative" className="text-quiet" />
          </div>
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

      <Note>
        <p>{text.source}</p>
      </Note>
    </div>
  );
}
