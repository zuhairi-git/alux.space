'use client';

import React, { useRef } from 'react';
import Button from '@/components/ui/Button';
import Prose from '@/components/ui/Prose';
import type { Locale } from '@/i18n';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import type { CopyItem } from './copy';
import {
  backgroundBehind,
  contrast,
  floorFor,
  formatRatio,
  intendedFamily,
  labelContrast,
  parseColor,
  px,
} from './measure';
import { PROSE } from './samples';
import { LangScope, Verdict, WORLD_NAMES, round, useMeasure } from './shared';

/**
 * The specimen's control tests: every button size in two text contexts, and a
 * link in running text, measured in the world and language being shown.
 */

type ScopeProps = { world: WorldId; appearance: ResolvedAppearance; locale: Locale };

/* ── Buttons ──────────────────────────────────────────────── */

interface ButtonResult {
  size: number;
  face: string;
  weight: string;
  transform: string;
  tracking: number;
  min: number;
  max: number;
  floor: number;
}

export function Buttons({ world, appearance, locale, label }: ScopeProps & { label: CopyItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const results = useMeasure(
    ref,
    (root) => {
      const out: Record<string, ButtonResult> = {};
      root.querySelectorAll<HTMLElement>('[data-probe]').forEach((el) => {
        const cs = getComputedStyle(el);
        const size = px(cs.fontSize);
        const ratios = labelContrast(el);
        out[el.dataset.probe ?? ''] = {
          size,
          face: intendedFamily(cs.fontFamily, (el.textContent ?? 'Aa').slice(0, 8))?.name ?? 'system font',
          weight: cs.fontWeight,
          transform: cs.textTransform,
          tracking: cs.letterSpacing === 'normal' ? 0 : px(cs.letterSpacing) / size,
          min: ratios?.min ?? 0,
          max: ratios?.max ?? 0,
          floor: floorFor(el),
        };
      });
      return out;
    },
    `${world}|${appearance}|${locale}`
  );

  const contexts = [
    { id: 'body', cls: 'type-body', title: 'In running text (type-body)' },
    { id: 'ui', cls: 'type-ui-body', title: 'In a toolbar or card (type-ui-body)' },
  ];

  return (
    <div ref={ref} className="space-y-6">
      {contexts.map((context) => (
        <div key={context.id} className="space-y-3">
          <div dir="ltr" lang="en" className="type-ui-label text-[var(--muted-foreground)]">
            {context.title}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {(['primary', 'secondary'] as const).map((variant) => (
              <div key={variant} className="surface-panel space-y-3 rounded-2xl p-4">
                <LangScope world={world} appearance={appearance} locale={locale} className={context.cls}>
                  <div className="flex flex-wrap items-center gap-3">
                    {(['sm', 'md', 'lg'] as const).map((size) => (
                      <Button key={size} variant={variant} size={size} data-probe={`${context.id}-${variant}-${size}`}>
                        {label.text}
                      </Button>
                    ))}
                  </div>
                </LangScope>
                <ul dir="ltr" lang="en" className="type-ui-meta space-y-1">
                  {(['sm', 'md', 'lg'] as const).map((size) => {
                    const r = results?.[`${context.id}-${variant}-${size}`];
                    return (
                      <li key={size}>
                        {r ? (
                          <Verdict pass={r.size >= r.floor - 0.05 && r.min >= 4.5}>
                            {variant} {size}: {round(r.size)}px · {r.face} {r.weight}
                            {r.transform !== 'none' ? ` · ${r.transform}` : ''}
                            {r.tracking ? ` · ${round(r.tracking, 3)}em` : ''} · {formatRatio(r.min)}
                            {r.max - r.min > 0.05 ? `–${formatRatio(r.max)}` : ''}
                            {r.size < r.floor - 0.05 ? ` · under the ${r.floor}px floor` : ''}
                          </Verdict>
                        ) : (
                          `${variant} ${size}: measuring…`
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
      <p dir="ltr" lang="en" className="type-ui-meta text-[var(--muted-foreground)]">
        Label: {label.source}.
      </p>
    </div>
  );
}

/* ── Links ────────────────────────────────────────────────── */

export function LinkInText({ world, appearance, locale, siteWorld }: ScopeProps & { siteWorld: WorldId }) {
  const ref = useRef<HTMLDivElement>(null);
  const copy = PROSE[locale];
  const result = useMeasure(
    ref,
    (root) => {
      const link = root.querySelector('a');
      const paragraph = link?.closest('p');
      if (!link || !paragraph) return null;
      const cs = getComputedStyle(link);
      const bg = backgroundBehind(link);
      const linkInk = parseColor(cs.color);
      const textInk = parseColor(getComputedStyle(paragraph).color);
      const line = parseColor(cs.textDecorationColor);
      return {
        underlined: cs.textDecorationLine.includes('underline'),
        underline: line ? contrast(line, bg) : null,
        thickness: cs.textDecorationThickness,
        againstText: linkInk && textInk ? contrast(linkInk, textInk) : null,
        againstPage: linkInk ? contrast(linkInk, bg) : null,
      };
    },
    `${world}|${appearance}|${locale}|${siteWorld}`
  );

  return (
    <div className="surface-panel mt-8 space-y-3 rounded-2xl p-5">
      <div ref={ref}>
        <LangScope world={world} appearance={appearance} locale={locale}>
          <Prose>
            <p>
              {copy.beforeLink}
              <a href="#prose-note" data-probe="link">
                {copy.link}
              </a>
              {copy.afterLink}
            </p>
          </Prose>
        </LangScope>
      </div>
      <ul dir="ltr" lang="en" className="type-ui-meta space-y-1 border-t border-[var(--border-subtle)] pt-3">
        {!result ? (
          <li>Measuring…</li>
        ) : (
          <>
            <li>
              <Verdict pass={result.againstPage !== null && result.againstPage >= 4.5}>
                Link text on the page: {formatRatio(result.againstPage)}
              </Verdict>
            </li>
            <li>
              <Verdict pass={result.underlined && result.underline !== null && result.underline >= 3}>
                {result.underlined
                  ? `Underlined (${result.thickness}), underline on the page: ${formatRatio(result.underline)}`
                  : 'Not underlined'}
              </Verdict>
            </li>
            <li>
              <Verdict pass={null}>
                Link against the text around it: {formatRatio(result.againstText)}
                {result.againstText !== null && result.againstText < 3 ? ', so colour alone cannot mark it' : ''}
              </Verdict>
            </li>
            {world !== siteWorld && (
              <li className="text-[var(--muted-foreground)]">
                Link styling in prose is a page-level rule in some worlds; with the site in {WORLD_NAMES[siteWorld]}, this
                shows {WORLD_NAMES[siteWorld]}&apos;s rule, not {WORLD_NAMES[world]}&apos;s.
              </li>
            )}
          </>
        )}
      </ul>
    </div>
  );
}
