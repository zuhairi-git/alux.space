'use client';

import React, { useRef } from 'react';
import { TEXT_VARIANTS, type TextVariant } from '@/components/ui/Text';
import type { Locale } from '@/i18n';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import type { CopyItem, StressCopy } from './copy';
import { fitInColumn, fontOf, inkExtents, inkGap, isArabicScript, px, type Fit } from './measure';
import { CLEARANCE, TIGHT_PAIRS } from './samples';
import { LangScope, PhoneColumn, SectionTitle, Verdict, round, useMeasure } from './shared';
import { Buttons, LinkInText } from './StressControls';

type ScopeProps = { world: WorldId; appearance: ResolvedAppearance; locale: Locale };

export default function Stress({
  world,
  appearance,
  locale,
  copy,
  siteWorld,
}: ScopeProps & { copy: StressCopy; siteWorld: WorldId }) {
  const scope = { world, appearance, locale };
  return (
    <>
      <section>
        <SectionTitle title="Real words on a phone">
          The site&apos;s own strings in this language, in the 335 pixel column and at the sizes of a phone that is 375
          pixels wide. A heading can only break at a space or after a hyphen, so a word wider than the column runs out of
          it.
        </SectionTitle>
        <PhoneCopy {...scope} copy={copy} />
      </section>

      <section>
        <SectionTitle title="Headings of two lines, and tight letters">
          Lines: whether the tallest capitals with an accent, or the tallest Arabic marks, stay clear of the line above. A
          letter that hangs down exactly above an accent needs more room still; that worst case is shown for information.
          Letters: the white space left in pairs that can close up into another letter, at the size of a phone.
        </SectionTitle>
        <Clearance {...scope} />
        {isArabicScript(locale) ? (
          <p dir="ltr" lang="en" className="type-ui-body mt-6">
            Letter pairs are a test for the Latin languages.
          </p>
        ) : (
          <Pairs {...scope} />
        )}
      </section>

      <section>
        <SectionTitle title="Buttons and links">
          Every button size, in a text (type-body) and in a toolbar (type-ui-body), because some worlds size a label by the
          text around it. Contrast is measured against every colour under the label.
        </SectionTitle>
        <Buttons {...scope} label={copy.button} />
        <LinkInText {...scope} siteWorld={siteWorld} />
      </section>
    </>
  );
}

/* ── Real copy ────────────────────────────────────────────── */

function PhoneCopy({ world, appearance, locale, copy }: ScopeProps & { copy: StressCopy }) {
  const ref = useRef<HTMLDivElement>(null);
  const word = copy.words[0];
  const items: Array<{ id: string; variant: TextVariant; item: CopyItem; label: string }> = [
    { id: 'hero', variant: 'statement', item: copy.hero, label: 'The opening sentence of Home' },
    { id: 'section', variant: 'h2', item: copy.sectionTitle, label: 'Longest section title' },
    { id: 'card', variant: 'h3', item: copy.cardTitle, label: 'Longest small title' },
    { id: 'word-display', variant: 'display', item: word, label: 'Longest word at display' },
    { id: 'word-h1', variant: 'h1', item: word, label: 'Longest word at h1' },
    { id: 'word-h2', variant: 'h2', item: word, label: 'Longest word at h2' },
  ];
  const key = `${world}|${appearance}|${locale}`;

  const fits = useMeasure(
    ref,
    (root) => {
      const out: Record<string, Fit> = {};
      root.querySelectorAll<HTMLElement>('[data-probe]').forEach((el) => {
        out[el.dataset.probe ?? ''] = fitInColumn(el);
      });
      return out;
    },
    key
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[auto_minmax(0,1fr)]">
      <div ref={ref} className="overflow-hidden">
        <LangScope world={world} appearance={appearance} locale={locale}>
          <PhoneColumn refreshKey={key} className="space-y-6 border-x border-foreground">
            {items.map(({ id, variant, item }) => (
              <div key={id} data-probe={id} className={TEXT_VARIANTS[variant].cls}>
                {item.text}
              </div>
            ))}
          </PhoneColumn>
        </LangScope>
      </div>
      <ul dir="ltr" lang="en" className="ruled-list type-ui-body self-start">
        {items.map(({ id, variant, item, label }) => {
          const fit = fits?.[id];
          const fitsColumn = !fit || fit.overflow <= 0.5;
          return (
            <li key={id} className="py-3">
              <div className="font-semibold">{label}</div>
              <div className="text-quiet">
                {TEXT_VARIANTS[variant].cls} · {item.source}
              </div>
              {fit ? (
                <Verdict pass={fitsColumn}>
                  {round(fit.size)}px · {fit.lines} {fit.lines === 1 ? 'line' : 'lines'}
                  {!fitsColumn
                    ? ` · “${fit.word}” runs ${Math.ceil(fit.overflow)}px out of the column`
                    : ' · fits the column'}
                </Verdict>
              ) : (
                'Measuring…'
              )}
            </li>
          );
        })}
        {copy.words.length > 1 && (
          <li className="py-3">
            Next longest: {copy.words.slice(1).map((w) => `“${w.text}”`).join(', ')}.
          </li>
        )}
      </ul>
    </div>
  );
}

/* ── Clearance ────────────────────────────────────────────── */

const HEADING_ROLES: TextVariant[] = ['display', 'h1', 'h2'];

interface ClearanceResult {
  size: number;
  line: number;
  rise: number;
  drop: number;
  shadow: number;
}

/** The lowest point of a text-shadow below the glyph, in px. */
function shadowDrop(textShadow: string): number {
  if (!textShadow || textShadow === 'none') return 0;
  let drop = 0;
  for (const match of textShadow.matchAll(/(-?[\d.]+)px\s+(-?[\d.]+)px/g)) {
    drop = Math.max(drop, parseFloat(match[2]));
  }
  return drop;
}

function Clearance({ world, appearance, locale }: ScopeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const glyphs = isArabicScript(locale) ? CLEARANCE.arabic : CLEARANCE.latin;
  const results = useMeasure(
    ref,
    async (root) => {
      const out: Record<string, ClearanceResult> = {};
      for (const el of Array.from(root.querySelectorAll<HTMLElement>('[data-probe]'))) {
        const cs = getComputedStyle(el);
        const font = fontOf(cs);
        const [above, below] = await Promise.all([inkExtents(font, glyphs.above), inkExtents(font, glyphs.below)]);
        if (!above || !below) continue;
        out[el.dataset.probe ?? ''] = {
          size: px(cs.fontSize),
          line: px(cs.lineHeight),
          rise: above.ascent,
          drop: below.descent,
          shadow: shadowDrop(cs.textShadow),
        };
      }
      return out;
    },
    `${world}|${appearance}|${locale}`
  );

  return (
    <div ref={ref} className="ruled-list">
      {HEADING_ROLES.map((variant) => {
        const r = results?.[variant];
        // Accents against the baseline of the line above.
        const accents = r ? r.line - r.rise : 0;
        // A descender directly above an accent, with any print shadow under it.
        const worst = r ? r.line - r.rise - r.drop - r.shadow : 0;
        const describe = (px: number) => (px >= 0 ? `clear by ${round(px)}px` : `overlap ${round(-px)}px`);
        return (
          <div key={variant} className="grid gap-x-8 gap-y-4 pt-4 pb-8 xl:grid-cols-[18rem_minmax(0,1fr)]">
            <div dir="ltr" lang="en" className="type-ui-body space-y-1">
              <div className="type-ui-data">{TEXT_VARIANTS[variant].cls}</div>
              {r ? (
                <>
                  <div className="text-quiet">
                    line {round(r.line)}px · accents rise {round(r.rise)}px · descenders drop {round(r.drop)}px
                    {r.shadow > 0 ? ` · print shadow ${round(r.shadow)}px` : ''}
                  </div>
                  <div>
                    <Verdict pass={accents >= 0}>
                      Accents: {describe(accents)} ({round(accents / r.size, 3)}em)
                    </Verdict>
                  </div>
                  <div>
                    <Verdict pass={null}>Under a descender: {describe(worst)}</Verdict>
                  </div>
                </>
              ) : (
                <div>Measuring…</div>
              )}
            </div>
            <LangScope world={world} appearance={appearance} locale={locale}>
              <div data-probe={variant} className={`${TEXT_VARIANTS[variant].cls} wrap-anywhere`}>
                {glyphs.below}
                <br />
                {glyphs.above}
              </div>
            </LangScope>
          </div>
        );
      })}
    </div>
  );
}

/* ── Letter pairs ─────────────────────────────────────────── */

function Pairs({ world, appearance, locale }: ScopeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const key = `${world}|${appearance}|${locale}`;
  const results = useMeasure(
    ref,
    (root) => {
      const out: Record<string, { size: number; tracking: number; gaps: Array<{ pair: string; gap: number }> }> = {};
      root.querySelectorAll<HTMLElement>('[data-probe]').forEach((el) => {
        const cs = getComputedStyle(el);
        const size = px(cs.fontSize);
        const tracking = cs.letterSpacing === 'normal' ? 0 : px(cs.letterSpacing);
        const gaps = TIGHT_PAIRS.flatMap((pair) => {
          const gap = inkGap(fontOf(cs), size, pair, tracking);
          return gap === null ? [] : [{ pair, gap }];
        });
        out[el.dataset.probe ?? ''] = { size, tracking, gaps };
      });
      return out;
    },
    key
  );

  return (
    <div ref={ref} className="mt-14 grid gap-10 lg:grid-cols-[auto_minmax(0,1fr)]">
      <LangScope world={world} appearance={appearance} locale={locale}>
        <PhoneColumn refreshKey={key} className="space-y-3">
          {HEADING_ROLES.map((variant) => (
            <div key={variant} data-probe={variant} className={TEXT_VARIANTS[variant].cls}>
              {TIGHT_PAIRS.join(' ')}
            </div>
          ))}
        </PhoneColumn>
      </LangScope>
      <ul dir="ltr" lang="en" className="ruled-list type-ui-body self-start">
        {HEADING_ROLES.map((variant) => {
          const r = results?.[variant];
          const closest = r?.gaps.length ? Math.min(...r.gaps.map((g) => g.gap)) : null;
          return (
            <li key={variant} className="py-3">
              <div className="type-ui-data">{TEXT_VARIANTS[variant].cls}</div>
              {r && closest !== null ? (
                <>
                  <div className="text-quiet">
                    {round(r.size)}px · tracking {round(r.tracking, 2)}px
                  </div>
                  <Verdict pass={closest <= 0 ? false : closest < 0.75 ? null : true}>
                    {r.gaps.map((g) => `${g.pair} ${round(g.gap, 2)}`).join(' · ')}px
                    {closest <= 0 ? ' · a pair touches' : closest < 0.75 ? ' · tight' : ''}
                  </Verdict>
                </>
              ) : (
                'Measuring…'
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
