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
  /** Days marked with a point and named beside it. */
  points?: { day: number; label: string }[];
  /** A day set apart with an upright line and named beside it. */
  event?: { day: number; label: string } | null;
  day: number;
  dayLabel: string;
  onDay: (day: number) => void;
}

const X_TICKS = [0, 7, 14, 21, 30];
const at = (day: number) => `${(day / DAYS) * 100}%`;

/**
 * A line over 30 days. The day being read is the one thing in the accent: an
 * upright hairline, its bead on the line, and the value above it. The SVG
 * stretches to the space it gets, so it holds only the lines; points and text
 * are HTML on top and keep their size.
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
      <div dir="ltr" className="ps-14 pe-2">
        <div role="img" aria-label={description} aria-describedby={axisId}>
          {/* The day being read, in its own row so it never covers the line. */}
          <div className="relative h-8">
            <span
              className={`absolute bottom-1 whitespace-nowrap type-body-sm font-semibold nums-tabular text-[var(--primary)] ${shift(day)}`}
              style={{ insetInlineStart: at(day) }}
            >
              <bdi>{dayLabel}</bdi>
            </span>
          </div>

          <div
            data-plot
            className="relative h-60 cursor-crosshair touch-pan-y"
            onPointerDown={readDay}
            onPointerMove={readDay}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full overflow-visible"
              fill="none"
            >
              {[0, 25, 50, 75].map((y) => (
                <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="var(--border-subtle)" vectorEffect="non-scaling-stroke" />
              ))}
              <line x1="0" x2="100" y1="100" y2="100" stroke="var(--border-control)" vectorEffect="non-scaling-stroke" />
              {event && (
                <line
                  x1={(event.day / DAYS) * 100}
                  x2={(event.day / DAYS) * 100}
                  y1="0"
                  y2="100"
                  stroke="var(--foreground)"
                  strokeWidth="1.5"
                  strokeDasharray="2 5"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              <line
                x1={(day / DAYS) * 100}
                x2={(day / DAYS) * 100}
                y1="0"
                y2="100"
                stroke="var(--primary)"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={line}
                data-line
                stroke="var(--foreground)"
                strokeWidth="2.25"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {[max, max / 2, 0].map((value) => (
              <span
                key={value}
                className="absolute end-full pe-3 -translate-y-1/2 type-micro nums-tabular text-quiet"
                style={{ top: top(value) }}
              >
                {formatTick(value)}
              </span>
            ))}

            {event && (
              <span
                className={`absolute top-2 whitespace-nowrap px-1.5 type-body-sm ${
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
                  className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground"
                  style={{ insetInlineStart: at(point.day), top: top(values[point.day]) }}
                />
                {/* The value of the day being read is above the plot already. */}
                {point.day !== day && (
                  <span
                    className={`absolute whitespace-nowrap px-1 type-micro nums-tabular ${
                      point.day < 5 ? 'ms-3 -translate-y-1/2' : `-mt-3 -translate-y-full ${shift(point.day)}`
                    }`}
                    style={{ insetInlineStart: at(point.day), top: top(values[point.day]) }}
                  >
                    {point.label}
                  </span>
                )}
              </React.Fragment>
            ))}

            <span
              className="absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--background)] bg-[var(--primary)]"
              style={{ insetInlineStart: at(day), top: top(values[day]) }}
            />
          </div>

          <div className="relative h-7">
            {X_TICKS.map((tick) => (
              <span
                key={tick}
                className="absolute top-1.5 -translate-x-1/2 type-micro nums-tabular text-quiet"
                style={{ insetInlineStart: at(tick) }}
              >
                {tick}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p id={axisId} className="text-center type-micro text-quiet">
        {axisLabel}
      </p>
    </div>
  );
}
