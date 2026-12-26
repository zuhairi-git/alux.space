'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Text from '@/components/ui/Text';
import Heading from '@/components/ui/Heading';
import { LOCALE_CONFIG, type Locale } from '@/i18n';
import { WORLDS } from '@/worlds/registry';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import enCatalog from '@/locales/en/common.json';
import type { DivProps } from '../shared/WorldScope';
import { lengthAt, loadFontsFor } from './measure';

/** A phone: a 375px window with the 20px page margin at both sides. */
export const PHONE_WINDOW = 375;
export const PHONE_COLUMN = 335;
const FLUID_ROLES = ['title', 'statement', 'display', 'h1', 'h2', 'h3', 'lead', 'reading', 'metric'];

/**
 * A column the width of a phone's text column, with every fluid type size set
 * to the value a 375px window gets. Place it inside the element that carries
 * the world (LangScope), so it reads that world's own size tokens.
 */
export function PhoneColumn({
  refreshKey,
  className = '',
  children,
}: {
  /** Recompute the sizes when this changes (world, appearance, language). */
  refreshKey: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [sizes, setSizes] = useState<Record<string, string>>({});

  useLayoutEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const tokens = getComputedStyle(parent);
    const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const next: Record<string, string> = {};
    for (const role of FLUID_ROLES) {
      const value = lengthAt(tokens.getPropertyValue(`--type-${role}-size`), PHONE_WINDOW, rootPx);
      if (value) next[`--type-${role}-size`] = `${value.toFixed(2)}px`;
    }
    setSizes(next);
  }, [refreshKey]);

  return (
    <div ref={ref} data-phone className={className} style={{ ...sizes, inlineSize: PHONE_COLUMN } as React.CSSProperties}>
      {children}
    </div>
  );
}

export const WORLD_NAMES = Object.fromEntries(
  WORLDS.map((w) => [w.id, enCatalog.worlds[w.id].name])
) as Record<WorldId, string>;

/** Every world in every appearance it is designed for. */
export const COMBINATIONS: Array<{ world: WorldId; appearance: ResolvedAppearance; key: string }> = WORLDS.flatMap(
  (w) =>
    (['light', 'dark'] as const)
      .filter((appearance) => w.appearances.includes(appearance))
      .map((appearance) => ({ world: w.id, appearance, key: `${w.id}-${appearance}` }))
);

/**
 * Sample text in one language inside a scoped world. The world attributes are
 * repeated on the element that carries `lang`, so the world's own Arabic rules
 * (`[data-world=x]:lang(ar)`) reach it, as they do on the page root.
 */
export function LangScope({
  world,
  appearance,
  locale,
  children,
  ...rest
}: DivProps & { world: WorldId; appearance: ResolvedAppearance; locale: Locale }) {
  const config = LOCALE_CONFIG[locale];
  return (
    <div {...rest} lang={config.htmlLang} dir={config.dir} data-world={world} data-appearance={appearance}>
      {children}
    </div>
  );
}

export function round(n: number, digits = 1): number {
  const scale = Math.pow(10, digits);
  return Math.round(n * scale) / scale;
}

/**
 * Waits for CSS transitions under `root` (a world switch fades colours), then
 * jumps any still running to their end: in a background tab transitions do
 * not advance, and a measurement taken mid-fade reports the previous world.
 */
async function transitionsSettled(root: HTMLElement): Promise<void> {
  const running = root.getAnimations({ subtree: true }).filter((animation) => 'transitionProperty' in animation);
  if (!running.length) return;
  await Promise.race([
    Promise.all(running.map((animation) => animation.finished.catch(() => undefined))),
    new Promise((resolve) => setTimeout(resolve, 1200)),
  ]);
  running.forEach((animation) => {
    try {
      if (animation.playState === 'running') animation.finish();
    } catch {
      // Already finished or cancelled: nothing to do.
    }
  });
}

/**
 * Runs `measure` on the element behind `ref` once the faces its probes
 * ([data-probe]) use have loaded and its colours have stopped transitioning,
 * and again whenever more fonts finish loading. `key` names the inputs: the
 * measurement reruns when it changes.
 */
export function useMeasure<T>(
  ref: React.RefObject<HTMLElement | null>,
  measure: (root: HTMLElement) => T | Promise<T>,
  key: string
): T | null {
  const fonts = useFontsVersion();
  const [value, setValue] = useState<T | null>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let alive = true;
    // A timer rather than animation frames, which a page in a background tab
    // (or a headless capture) may never get.
    const timer = window.setTimeout(() => {
      loadFontsFor(Array.from(root.querySelectorAll('[data-probe]')))
        .then(() => transitionsSettled(root))
        .then(() => measure(root))
        .then((result) => {
          if (alive) setValue(result);
        });
    }, 30);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
    // `measure` is a new function each render; `key` says when its inputs changed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, fonts]);
  return value;
}

/** Increments whenever web fonts finish loading, so measurements can run again. */
export function useFontsVersion(): number {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const fonts = document.fonts;
    if (!fonts) return;
    let alive = true;
    const bump = () => {
      if (alive) setVersion((n) => n + 1);
    };
    fonts.addEventListener('loadingdone', bump);
    fonts.ready.then(bump);
    return () => {
      alive = false;
      fonts.removeEventListener('loadingdone', bump);
    };
  }, []);
  return version;
}

export function SectionTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header dir="ltr" lang="en" className="mb-8 space-y-4">
      <Heading level={2}>{title}</Heading>
      {children && (
        <Text variant="reading" measure="reading">
          {children}
        </Text>
      )}
    </header>
  );
}

/** A row of mutually exclusive options, in a language each and with some of them out of reach. */
export function Options<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ id: T; label: string; lang?: string; disabled?: boolean }>;
  onChange: (id: T) => void;
}) {
  const labelId = `specimen-${label.toLowerCase()}`;
  return (
    <div className="type-ui-label flex flex-wrap items-baseline gap-x-5">
      <span id={labelId} className="w-24 text-quiet max-sm:w-full">
        {label}
      </span>
      <div role="group" aria-labelledby={labelId} className="flex flex-1 flex-wrap gap-x-5">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            lang={option.lang}
            disabled={option.disabled}
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className="min-h-11 cursor-pointer aria-pressed:font-semibold disabled:cursor-not-allowed disabled:text-quiet disabled:line-through lg:min-h-9"
          >
            <span className="mark-sweep">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** A measured value with its verdict. `pass` null means the value is information, not a check. */
export function Verdict({ pass, children }: { pass: boolean | null; children: React.ReactNode }) {
  if (pass === false) {
    return (
      <span className="font-semibold text-[var(--color-error)]">
        <span aria-hidden="true">✕ </span>
        <span className="sr-only">Fails: </span>
        {children}
      </span>
    );
  }
  return (
    <span className={pass ? '' : 'text-quiet'}>
      {pass && <span aria-hidden="true">✓ </span>}
      {children}
    </span>
  );
}
