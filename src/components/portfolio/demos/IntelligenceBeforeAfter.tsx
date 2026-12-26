'use client';

import React, { useState } from 'react';
import { Icon, LiveRegion, Segmented, Slider } from '@/design-system';
import {
  demoText,
  REPORTS,
  tasks,
  type Side,
  type View,
} from '@/content/portfolio/intelligence-by-design/demo';
import { SourceTag } from '../MetricBlock';
import type { DemoProps } from './index';

/**
 * One report before and after, task by task, as paired bars, and what the
 * difference adds up to in a month.
 *
 * Every bar is drawn on one scale, the length of the whole manual workflow,
 * so the three tasks and their total can be compared by eye. The scale stays
 * the same in every view; only the bars that are shown change.
 */

const SIDES: Side[] = ['before', 'after'];

const sum = (side: Side) => tasks.reduce((total, task) => total + task[side], 0);
const TOTAL = { before: sum('before'), after: sum('after') };

/** One hue at two strengths. Each bar is also named, so colour is not the only cue. */
const FILL: Record<Side, string> = {
  before: 'color-mix(in oklab, var(--project-accent) 55%, var(--surface-1))',
  after: 'var(--project-accent)',
};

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
    <div className="space-y-8">
      <LiveRegion message={announcement} />

      <div className="space-y-4">
        <div className="flex flex-col items-start gap-4 @2xl/demo:flex-row @2xl/demo:items-center @2xl/demo:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h4 className="type-ui-title">{text.chartTitle}</h4>
            <SourceTag source="illustrative" className="text-[var(--muted-foreground)]" />
          </div>
          <Segmented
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
              className={`py-5 space-y-3 border-t ${
                row.isTotal ? 'border-[var(--border-strong)]' : 'border-[var(--border-subtle)]'
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h5 className="type-ui-heading">{row.title}</h5>
                {view === 'both' && (
                  <span data-change className="type-ui-heading nums-tabular shrink-0" dir="ltr">
                    {change(row.time.before, row.time.after)}
                  </span>
                )}
              </div>
              <ul className="space-y-3 @3xl/demo:space-y-0">
                {shown.map((side) => (
                  <li
                    key={side}
                    data-side={side}
                    className="grid grid-cols-1 gap-x-6 gap-y-1 @3xl/demo:grid-cols-[21rem_minmax(0,1fr)] @3xl/demo:items-center"
                  >
                    <span className="type-ui-label text-[var(--muted-foreground)]">
                      <span className="font-semibold text-[var(--foreground)]">{text.sides[side]}</span>
                      {' · '}
                      {row[side]}
                    </span>
                    {/* The rule at the start is the zero line, shared by both bars. */}
                    <span className="flex items-center gap-2.5 self-stretch py-1 border-s border-[var(--project-rule)]">
                      <span
                        aria-hidden="true"
                        className="h-3.5 shrink-0 rounded-e-sm transition-[width] duration-300 motion-reduce:transition-none"
                        style={{
                          // The value sits after the bar, so the bar leaves it room.
                          width: `calc((100% - 5.5rem) * ${row.time[side] / TOTAL.before})`,
                          background: FILL[side],
                        }}
                      />
                      <span className="type-ui-label font-semibold nums-tabular whitespace-nowrap">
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

      <div className="surface-elevated rounded-2xl p-5 @2xl/demo:p-6 space-y-6">
        <div className="grid grid-cols-1 gap-x-10 gap-y-4 @2xl/demo:grid-cols-2 @2xl/demo:items-start">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h4 className="type-ui-title">{text.monthTitle}</h4>
            <SourceTag source="illustrative" className="text-[var(--muted-foreground)]" />
          </div>
          <Slider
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
        <dl className="grid grid-cols-1 gap-5 @2xl/demo:grid-cols-3">
          {figures.map((figure) => (
            <div key={figure.key} data-month={figure.key} className="border-s-2 border-[var(--project-rule)] ps-4 space-y-1">
              <dt className="type-ui-label text-[var(--muted-foreground)]">{figure.label}</dt>
              <dd className="space-y-1">
                <span className="block type-ui-metric nums-tabular">{duration(figure.value)}</span>
                <span className="block type-ui-label text-[var(--muted-foreground)]">{perReport(figure.each)}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="flex items-start gap-2 type-ui-label measure-reading text-[var(--muted-foreground)]">
        <Icon name="info" size="xs" className="mt-0.5 shrink-0" />
        <span>{text.source}</span>
      </p>
    </div>
  );
}
