'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Glyph, PlatformButton } from '../../kit';
import { pct } from '../data';

// Pieces the Meridian screens share. Each is written once, against the kit.

/** A figure: tabular monospace, so prices line up and do not jitter. */
export function Num({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <span className={`mi-num ${className}`.trim()}>{children}</span>;
}

export const toneOf = (value: number) => (value < 0 ? 'd-bad' : 'd-good');

/**
 * A move, up or down. Direction is carried three ways (sign, arrow, colour),
 * so it never rests on red and green alone.
 */
export function Delta({ value, digits = 1, badge = false, className = '' }: { value: number; digits?: number; badge?: boolean; className?: string }) {
  const down = value < 0;
  return (
    <span className={`${badge ? 'd-badge' : 'inline-flex items-center gap-1'} ${toneOf(value)} ${className}`.trim()}>
      <Glyph name={down ? 'trending_down' : 'trending_up'} size={12} />
      <Num>{pct(value, digits)}</Num>
      <span className="d-sr">{down ? 'down' : 'up'}</span>
    </span>
  );
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="dt-headline">{title}</h2>
      {action && (
        <PlatformButton variant="plain" onPress={onAction}>
          {action}
        </PlatformButton>
      )}
    </div>
  );
}

/** A ticker's symbol in a tinted tile: the avatar of a security. */
export function TickerTile({ ticker, size = 40 }: { ticker: string; size?: number }) {
  return (
    <span className="d-tint d-tile dt-micro dt-strong inline-flex flex-none items-center justify-center" style={{ inlineSize: size, blockSize: size }} aria-hidden="true">
      {ticker.slice(0, 4)}
    </span>
  );
}

/** Counts up to a figure once, when it first appears. Read out as its final value. */
export function CountUp({ value, format, className = '' }: { value: number; format: (value: number) => string; className?: string }) {
  const [shown, setShown] = useState(value);
  const from = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value);
      return;
    }
    const start = performance.now();
    const origin = from.current;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      // Ease out: fast at first, settling on the figure.
      const eased = 1 - (1 - t) ** 3;
      setShown(origin + (value - origin) * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
      else from.current = value;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span className={className}>
      <span aria-hidden="true">{format(shown)}</span>
      <span className="d-sr">{format(value)}</span>
    </span>
  );
}

interface ScrubChartProps {
  data: number[];
  /** What each point is called: a time, a day, a month. */
  labelFor: (index: number) => string;
  format: (value: number) => string;
  /** Names the chart for assistive technology: "NVDA price, past month". */
  label: string;
  height?: number;
  /** A kit colour class for the line: d-good, d-bad or d-accent. */
  tone: string;
}

/**
 * An area chart that can be read point by point.
 *
 * Dragging across it (or hovering with a mouse) moves a cursor; the value
 * under the cursor is shown in a line above the plot, never on top of it. With
 * a keyboard it is a slider: Left and Right step through the points, Home and
 * End jump to the ends, Escape lets go. Dragging vertically still scrolls the
 * screen.
 */
export function ScrubChart({ data, labelFor, format, label, height = 112, tone }: ScrubChartProps) {
  const [index, setIndex] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const gradient = useId();
  const W = 320;
  const last = data.length - 1;
  const min = Math.min(...data);
  const range = Math.max(...data) - min || 1;
  const x = (i: number) => (i / last) * W;
  const y = (value: number) => 6 + (1 - (value - min) / range) * (height - 12);
  const line = data.map((value, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(value).toFixed(1)}`).join(' ');

  const indexAt = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return last;
    let ratio = (clientX - rect.left) / rect.width;
    if (getComputedStyle(box.current as Element).direction === 'rtl') ratio = 1 - ratio;
    return Math.max(0, Math.min(last, Math.round(ratio * last)));
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
    const current = index ?? last;
    let next = current;
    if (event.key === 'ArrowRight') next = current + (rtl ? -1 : 1);
    else if (event.key === 'ArrowLeft') next = current + (rtl ? 1 : -1);
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else if (event.key === 'Escape') {
      setIndex(null);
      return;
    } else return;
    event.preventDefault();
    setIndex(Math.max(0, Math.min(last, next)));
  };

  const active = index ?? last;

  return (
    <div className="flex flex-col gap-1">
      <p className="dt-footnote d-fg2 flex items-center justify-between gap-3" aria-hidden="true">
        <span>{index === null ? 'Latest' : labelFor(active)}</span>
        <Num className="d-fg dt-strong">{format(data[active])}</Num>
      </p>
      <div
        ref={box}
        className={`mi-chart ${tone}`}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={active}
        aria-valuetext={`${labelFor(active)}: ${format(data[active])}`}
        onKeyDown={onKeyDown}
        onBlur={() => setIndex(null)}
        onPointerDown={(event) => setIndex(indexAt(event.clientX))}
        onPointerMove={(event) => {
          if (event.pointerType === 'mouse' || event.buttons > 0) setIndex(indexAt(event.clientX));
        }}
        onPointerLeave={() => setIndex(null)}
        onPointerUp={(event) => {
          if (event.pointerType !== 'mouse') setIndex(null);
        }}
      >
        <svg key={line} className="mi-chart-plot" viewBox={`0 0 ${W} ${height}`} height={height} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line} L${W},${height} L0,${height} Z`} fill={`url(#${gradient})`} />
          <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {index !== null && (
          <>
            <span className="mi-chart-cursor" style={{ insetInlineStart: `${(active / last) * 100}%` }} />
            <span className="mi-chart-dot" style={{ insetInlineStart: `${(active / last) * 100}%`, insetBlockStart: y(data[active]) }} />
          </>
        )}
      </div>
    </div>
  );
}

/** The share of a ring that is filled, with the figure in the middle. */
export function Ring({ segments, center, size = 80, label }: { segments: { share: number; color: string }[]; center: string; size?: number; label: string }) {
  const RING = 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831';
  let offset = 0;
  return (
    <div className="relative flex flex-none items-center justify-center" role="img" aria-label={label}>
      <svg className="-rotate-90" width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
        <path d={RING} fill="none" strokeWidth="3.5" style={{ stroke: 'var(--d-fill-strong)' }} />
        {segments.map((segment, i) => {
          const dashOffset = -offset;
          offset += segment.share;
          return (
            <path key={i} d={RING} fill="none" strokeWidth="3.5" strokeDasharray={`${segment.share - 1.5}, 100`} strokeDashoffset={dashOffset} strokeLinecap="round" style={{ stroke: segment.color }} />
          );
        })}
      </svg>
      <span className="dt-headline mi-num absolute" aria-hidden="true">
        {center}
      </span>
    </div>
  );
}
