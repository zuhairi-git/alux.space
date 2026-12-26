'use client';

import React, { useId } from 'react';
import { DAYS } from './model';

interface DayChartProps {
  /** One value per day, day 0 first. */
  values: number[];
  /** The value at the top of the chart. */
  max: number;
  formatTick: (value: number) => string;
  /** The chart in words, for people who cannot see it. */
  description: string;
  axisLabel: string;
  /** Days marked with a dot and named beside it. */
  points?: { day: number; label: string }[];
  /** A day set apart with a dashed line. */
  event?: { day: number; label: string } | null;
  day: number;
  dayLabel: string;
  onDay: (day: number) => void;
}

const X_TICKS = [0, 7, 14, 21, 30];
const at = (day: number) => `${(day / DAYS) * 100}%`;

/**
 * A line over 30 days. The SVG stretches to the space it gets, so it holds
 * only the lines; dots and text are HTML on top and keep their own size.
 * Time runs left to right in every language, so the plot is always `ltr` and a
 * label in another direction is isolated in a <bdi>.
 */
export default function DayChart({
  values,
  max,
  formatTick,
  description,
  axisLabel,
  points = [],
  event,
  day,
  dayLabel,
  onDay,
}: DayChartProps) {
  const axisId = useId();
  const top = (value: number) => `${100 - (value / max) * 100}%`;
  const line = values
    .map((value, index) => `${index ? 'L' : 'M'}${(index / DAYS) * 100} ${100 - (value / max) * 100}`)
    .join('');

  const readDay = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const share = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    onDay(Math.round(share * DAYS));
  };

  // Text near an edge hangs from that edge instead of running out of the plot.
  const shift = (near: number) =>
    near < 5 ? '' : near > DAYS - 5 ? '-translate-x-full' : '-translate-x-1/2';

  return (
    <div className="space-y-1">
      <div dir="ltr" className="ps-12 pe-2">
        <div role="img" aria-label={description} aria-describedby={axisId}>
          {/* The day being read, in its own row so it never covers the line. */}
          <div className="relative h-7">
            <span
              className={`absolute top-0 whitespace-nowrap rounded-md bg-[var(--surface-2)] px-1.5 py-0.5 type-ui-meta nums-tabular text-[var(--foreground)] ${shift(day)}`}
              style={{ insetInlineStart: at(day) }}
            >
              <bdi>{dayLabel}</bdi>
            </span>
          </div>

          <div
            data-plot
            className="relative h-44 cursor-crosshair touch-pan-y"
            onPointerDown={readDay}
            onPointerMove={readDay}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible"
              fill="none"
            >
              {[0, 50, 100].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="100"
                  y1={y}
                  y2={y}
                  stroke={y === 100 ? 'var(--border-strong)' : 'var(--border-subtle)'}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <path
                d={`${line}L100 100L0 100Z`}
                fill="color-mix(in oklab, var(--project-accent) 14%, var(--surface-1))"
              />
              {event && (
                <line
                  x1={(event.day / DAYS) * 100}
                  x2={(event.day / DAYS) * 100}
                  y1="0"
                  y2="100"
                  stroke="var(--muted-foreground)"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              <line
                x1={(day / DAYS) * 100}
                x2={(day / DAYS) * 100}
                y1="0"
                y2="100"
                stroke="var(--foreground)"
                strokeOpacity="0.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={line}
                data-line
                stroke="var(--project-accent)"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {[max, max / 2, 0].map((value) => (
              <span
                key={value}
                className="absolute end-full pe-2 -translate-y-1/2 type-ui-meta nums-tabular text-[var(--muted-foreground)]"
                style={{ top: top(value) }}
              >
                {formatTick(value)}
              </span>
            ))}

            {event && (
              <span
                className={`absolute top-1 whitespace-nowrap rounded bg-[var(--surface-1)] px-1 type-ui-meta text-[var(--foreground)] ${
                  event.day > DAYS / 2 ? '-translate-x-full -ms-1.5' : 'ms-1.5'
                }`}
                style={{ insetInlineStart: at(event.day) }}
              >
                <bdi>{event.label}</bdi>
              </span>
            )}

            {points.map((point) => (
              <React.Fragment key={point.day}>
                <span
                  className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--project-accent)] ring-2 ring-[var(--surface-1)]"
                  style={{ insetInlineStart: at(point.day), top: top(values[point.day]) }}
                />
                <span
                  className={`absolute whitespace-nowrap rounded bg-[var(--surface-1)] px-0.5 type-ui-meta nums-tabular text-[var(--foreground)] ${
                    point.day < 5 ? 'ms-2 -translate-y-1/2' : `-mt-2.5 -translate-y-full ${shift(point.day)}`
                  }`}
                  style={{ insetInlineStart: at(point.day), top: top(values[point.day]) }}
                >
                  {point.label}
                </span>
              </React.Fragment>
            ))}

            <span
              className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--project-accent)] bg-[var(--surface-1)]"
              style={{ insetInlineStart: at(day), top: top(values[day]) }}
            />
          </div>

          <div className="relative h-5">
            {X_TICKS.map((tick) => (
              <span
                key={tick}
                className="absolute top-1 -translate-x-1/2 type-ui-meta nums-tabular text-[var(--muted-foreground)]"
                style={{ insetInlineStart: at(tick) }}
              >
                {tick}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p id={axisId} className="text-center type-ui-meta text-[var(--muted-foreground)]">
        {axisLabel}
      </p>
    </div>
  );
}
