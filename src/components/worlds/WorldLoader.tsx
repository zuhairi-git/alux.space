'use client';

import React from 'react';
import { BrandLogoGlyph } from '@/components/ui/BrandLogo';
import { useWorld } from '@/context/WorldContext';
import type { WorldId } from '@/worlds/types';

/*
 * World loaders — each world's loading identity.
 *
 * Every loader is drawn on a fixed 120 × 120 stage and scaled to its size
 * class, so paths (orbits, the figure-eight) stay exact at any size. Motion
 * is pure CSS in the world's stylesheet and stops under reduced motion,
 * leaving a still, recognisable mark. Loaders are indeterminate: nothing here
 * pretends to know a percentage.
 */

export type WorldLoaderSize = 'sm' | 'md' | 'lg';

interface WorldLoaderProps {
  size?: WorldLoaderSize;
  /** Accessible label. Omit when a parent region already announces loading. */
  label?: string;
  /** Show the label under the mark as well as to assistive tech. */
  showLabel?: boolean;
  /** Render a specific world's loader (previews, the travel status). */
  world?: WorldId;
  className?: string;
}

const GLYPH_PATHS = [
  'M178.85 164.657L255.275 92.9206L243.434 431.98L162.322 373.344L178.85 164.657Z',
  'M333.024 164.641L255.588 92.9403L267.428 432L349.678 373.324L333.024 164.641Z',
  'M169.328 165.178L80.5269 123.244L159.981 372.848L169.328 165.178Z',
  'M342.672 165.178L431.473 123.244L352.019 372.848L342.672 165.178Z',
];

/** The ALUX mark as SVG shards, fitted to a box centred on (60, 60). */
function Shards({ size = 56, className }: { size?: number; className?: string }) {
  const scale = size / 352;
  const x = 60 - size / 2;
  const y = 60 - (340 * scale) / 2;
  return (
    <g className={className} transform={`translate(${x} ${y}) scale(${scale}) translate(-80 -92)`}>
      {GLYPH_PATHS.map((d, i) => (
        <path key={d} d={d} className="wl-shard" style={{ '--i': i } as React.CSSProperties} />
      ))}
    </g>
  );
}

function OriginalLoader() {
  return (
    <svg className="wl-svg" viewBox="0 0 120 120" aria-hidden="true">
      <circle className="wl-track" cx="60" cy="60" r="52" />
      <circle className="wl-arc" cx="60" cy="60" r="52" pathLength={100} />
      <Shards size={58} className="wl-glyph" />
    </svg>
  );
}

const STARS: Array<[number, number, number]> = [
  [14, 22, 1.2], [104, 16, 1], [96, 98, 1.4], [20, 92, 1], [62, 8, 0.9],
  [8, 58, 1.1], [112, 64, 0.9], [40, 110, 1.2], [84, 112, 0.8], [30, 40, 0.7],
];

function NebulaLoader() {
  return (
    <>
      <svg className="wl-svg" viewBox="0 0 120 120" aria-hidden="true">
        {STARS.map(([cx, cy, r], i) => (
          <circle key={i} className="wl-star" cx={cx} cy={cy} r={r} style={{ '--i': i } as React.CSSProperties} />
        ))}
        <ellipse className="wl-ring" cx="60" cy="60" rx="50" ry="19" transform="rotate(-24 60 60)" />
        <ellipse className="wl-ring" cx="60" cy="60" rx="42" ry="15" transform="rotate(32 60 60)" />
        <Shards size={44} className="wl-glyph" />
      </svg>
      <span className="wl-orbiter wl-orbiter--a" />
      <span className="wl-orbiter wl-orbiter--b" />
      <span className="wl-orbiter wl-orbiter--c" />
    </>
  );
}

function MultiverseLoader() {
  return (
    <>
      <span className="wl-mv-dots" />
      <svg className="wl-svg wl-mv-burst" viewBox="0 0 120 120" aria-hidden="true">
        <polygon points="60,6 70,40 104,22 84,52 116,62 82,72 100,104 68,86 58,116 50,84 18,102 36,70 4,58 38,48 20,16 50,36" />
      </svg>
      <span className="wl-mv-panel" />
      <svg className="wl-svg wl-mv-ghost wl-mv-ghost--c" viewBox="0 0 120 120" aria-hidden="true">
        <Shards size={50} />
      </svg>
      <svg className="wl-svg wl-mv-ghost wl-mv-ghost--m" viewBox="0 0 120 120" aria-hidden="true">
        <Shards size={50} />
      </svg>
      <svg className="wl-svg wl-mv-ink" viewBox="0 0 120 120" aria-hidden="true">
        <Shards size={50} />
      </svg>
    </>
  );
}

const hexagon = (r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(60 + r * Math.cos(a)).toFixed(2)},${(60 + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

function HextechLoader() {
  return (
    <svg className="wl-svg" viewBox="0 0 120 120" aria-hidden="true">
      <g className="wl-hx-rays">
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            x1="60"
            y1="4"
            x2="60"
            y2={i % 2 ? 11 : 15}
            transform={`rotate(${i * 30} 60 60)`}
            style={{ '--i': i } as React.CSSProperties}
          />
        ))}
      </g>
      <polygon className="wl-hx-outer" points={hexagon(46)} />
      <polygon className="wl-hx-inner" points={hexagon(34)} pathLength={100} />
      <circle className="wl-hx-core" cx="60" cy="60" r="20" />
      <Shards size={30} className="wl-glyph" />
    </svg>
  );
}

const FIGURE_EIGHT = 'M60,60 C80,36 106,36 106,60 C106,84 80,84 60,60 C40,36 14,36 14,60 C14,84 40,84 60,60';

function TrisolarisLoader() {
  return (
    <>
      <svg className="wl-svg" viewBox="0 0 120 120" aria-hidden="true">
        <g className="wl-ts-ticks">
          {Array.from({ length: 60 }, (_, i) => (
            <line key={i} x1="60" y1="2" x2="60" y2={i % 5 === 0 ? 8 : 5} transform={`rotate(${i * 6} 60 60)`} />
          ))}
        </g>
        <circle className="wl-ts-ring" cx="60" cy="60" r="52" />
        <line className="wl-ts-axis" x1="52" y1="60" x2="68" y2="60" />
        <line className="wl-ts-axis" x1="60" y1="52" x2="60" y2="68" />
        <path className="wl-ts-orbit" d={FIGURE_EIGHT} />
      </svg>
      <span className="wl-body wl-body--a" />
      <span className="wl-body wl-body--b" />
      <span className="wl-body wl-body--c" />
    </>
  );
}

const LOADERS: Record<WorldId, () => React.JSX.Element> = {
  original: OriginalLoader,
  nebula: NebulaLoader,
  multiverse: MultiverseLoader,
  hextech: HextechLoader,
  trisolaris: TrisolarisLoader,
};

export default function WorldLoader({ size = 'md', label, showLabel = false, world, className = '' }: WorldLoaderProps) {
  const { world: activeWorld } = useWorld();
  const id = world ?? activeWorld;
  const Loader = LOADERS[id];
  return (
    <span
      className={`world-loader world-loader--${size} ${className}`}
      data-loader={id}
      role={label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
    >
      <span className="world-loader__frame">
        <span className="world-loader__stage">
          <Loader />
        </span>
      </span>
      {label && (showLabel ? <span className="world-loader__label">{label}</span> : <span className="sr-only">{label}</span>)}
    </span>
  );
}

/** The bare ALUX glyph, for places that only need a mark. */
export { BrandLogoGlyph };
