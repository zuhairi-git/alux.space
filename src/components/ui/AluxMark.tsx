'use client';

import React, { useId } from 'react';

/*
 * AluxMark — the ALUX glyph as four animatable shards.
 *
 * The one loading identity of the site: BrandLoader (buttons, regions,
 * redirects) and every world loader render it. Animated, it assembles —
 * the outer wings swing in, the two blades rise — then loops a ripple that
 * runs across the shards left to right, followed by a sweep of light.
 * Motion is CSS (src/design-system/loader.css); worlds tune it. Under
 * reduced motion it is a still, complete mark.
 *
 * Renders an <svg>, so it works in HTML and nested inside another SVG
 * (pass x / y / width / height). It sets no fill: it takes the fill of its
 * parent SVG, or `currentColor` where BrandLoader gives it one.
 */

const SHARDS = [
  { d: 'M178.85 164.657L255.275 92.9206L243.434 431.98L162.322 373.344L178.85 164.657Z', role: 'blade-start', order: 1 },
  { d: 'M333.024 164.641L255.588 92.9403L267.428 432L349.678 373.324L333.024 164.641Z', role: 'blade-end', order: 2 },
  { d: 'M169.328 165.178L80.5269 123.244L159.981 372.848L169.328 165.178Z', role: 'wing-start', order: 0 },
  { d: 'M342.672 165.178L431.473 123.244L352.019 372.848L342.672 165.178Z', role: 'wing-end', order: 3 },
] as const;

export interface AluxMarkProps extends Omit<React.SVGProps<SVGSVGElement>, 'ref'> {
  /** Assemble, then ripple. Off renders the still mark. */
  animated?: boolean;
  /** The sweep of light across the mark (skip on duplicate layers). */
  sheen?: boolean;
}

export default function AluxMark({ animated = true, sheen = true, className = '', ...svgProps }: AluxMarkProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `alux-mark-clip-${uid}`;
  const sheenId = `alux-mark-sheen-${uid}`;

  return (
    <svg
      viewBox="80 92 352 340"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`alux-mark${animated ? ' alux-mark--animated' : ''} ${className}`.trim()}
      {...svgProps}
    >
      {sheen && (
        <defs>
          <clipPath id={clipId}>
            {SHARDS.map((shard) => (
              <path key={shard.role} d={shard.d} />
            ))}
          </clipPath>
          <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--alux-sheen)', stopOpacity: 0 }} />
            <stop offset="0.5" style={{ stopColor: 'var(--alux-sheen)', stopOpacity: 'var(--alux-sheen-strength, 0.6)' }} />
            <stop offset="1" style={{ stopColor: 'var(--alux-sheen)', stopOpacity: 0 }} />
          </linearGradient>
        </defs>
      )}
      <g className="alux-mark__shards">
        {SHARDS.map((shard) => (
          <path
            key={shard.role}
            d={shard.d}
            className={`alux-mark__shard alux-mark__shard--${shard.role}`}
            style={{ '--i': shard.order } as React.CSSProperties}
          />
        ))}
      </g>
      {sheen && (
        <g clipPath={`url(#${clipId})`} className="alux-mark__sheen-layer">
          <rect className="alux-mark__sheen" x="80" y="80" width="150" height="364" fill={`url(#${sheenId})`} />
        </g>
      )}
    </svg>
  );
}

/** The ALUX letters, for the full lock-up on redirect and splash screens. */
export function AluxWordmark({ className = '', animated = true }: { className?: string; animated?: boolean }) {
  return (
    <svg
      viewBox="90 334 332 90"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`alux-wordmark${animated ? ' alux-wordmark--animated' : ''} ${className}`.trim()}
    >
      <path d="M118.163 334.438H120.339L130.451 369.51L115.731 422.502H90.131L118.163 334.438ZM146.963 406.886H125.587L130.963 387.174H141.203L126.099 334.438H149.523L177.555 422.502H151.443L146.963 406.886ZM186.07 334.438H211.67V422.502H186.07V334.438ZM217.046 401.894H244.438V422.502H217.046V401.894ZM291.16 423.526C282.2 423.526 275.288 422.8 270.424 421.35C265.56 419.899 261.976 417.552 259.672 414.31C257.539 411.323 256.216 407.526 255.704 402.918C255.192 398.31 254.936 391.44 254.936 382.31V334.438H280.536V387.43C280.536 390.587 280.621 393.616 280.792 396.518C280.963 398.822 281.347 400.486 281.944 401.51C282.541 402.534 283.565 403.174 285.016 403.43C286.296 403.771 288.344 403.942 291.16 403.942H294.104C294.787 403.942 295.555 403.856 296.408 403.686V423.398C295.811 423.483 294.957 423.526 293.848 423.526H291.16ZM301.784 334.438H327.384V382.31C327.384 390.672 327.213 396.987 326.872 401.254C326.531 405.52 325.592 409.104 324.056 412.006C322.349 415.334 319.747 417.894 316.248 419.686C312.749 421.478 307.928 422.63 301.784 423.142V334.438ZM336.527 334.438H365.583L421.519 422.502H392.335L336.527 334.438ZM383.375 352.358L393.103 334.438H421.135L396.815 373.606L383.375 352.358ZM360.591 382.566L373.903 403.686L364.047 422.502H336.015L360.591 382.566Z" />
    </svg>
  );
}
