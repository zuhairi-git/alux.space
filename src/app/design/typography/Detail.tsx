'use client';

import React, { useEffect, useRef, useState } from 'react';
import Text, { TEXT_VARIANTS, type TextVariant } from '@/components/ui/Text';
import Prose from '@/components/ui/Prose';
import type { Locale } from '@/i18n';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import type { StressCopy } from './copy';
import {
  charsPerLine,
  floorFor,
  intendedFamily,
  loadFontsFor,
  missingGlyphs,
  renderedFamily,
  weightNote,
  weightsLabel,
  type FamilyInfo,
} from './measure';
import { COVERAGE, EDITORIAL, FAMILY_SAMPLES, INTERFACE, PROSE, type RoleSample } from './samples';
import { LangScope, SectionTitle, Verdict, WORLD_NAMES, WorldScope, useFontsVersion } from './shared';
import Stress from './Stress';

interface Props {
  world: WorldId;
  appearance: ResolvedAppearance;
  locale: Locale;
  stress: StressCopy;
  siteWorld: WorldId;
}

/** One world, in depth: its faces, both scales, prose, stress tests, numerals. */
export default function Detail({ world, appearance, locale, stress, siteWorld }: Props) {
  const scope = { world, appearance, locale };
  return (
    <WorldScope world={world} appearance={appearance} className="space-y-20 rounded-3xl p-5 md:p-8">
      <section>
        <SectionTitle kicker="Families" title={`${WORLD_NAMES[world]}: the faces in use`}>
          Read from the computed styles of this world, in the language chosen above. Components ask for a role (heading,
          text, kicker, mono), never a typeface by name.
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <FamilyCard {...scope} role="Heading" variant="h2" use="Titles and headings" />
          <FamilyCard {...scope} role="Text" variant="body" use="Body, interface and reading" />
          <FamilyCard {...scope} role="Kicker" variant="kicker" use="The label above a title" />
          <FamilyCard {...scope} role="Mono" variant="ui-data" use="Code, ids and data" mono />
        </div>
      </section>

      <section>
        <SectionTitle kicker="Scale A" title="Editorial">
          Home, blog, case-study narrative and the portfolio hub. The larger sizes are fluid between a 375px and a
          1440px window; resize to see the figures move. A warning means the face cannot give the weight the role asks
          for, or the text is under the floor.
        </SectionTitle>
        <RoleRows rows={EDITORIAL} {...scope} />
      </section>

      <section>
        <SectionTitle kicker="Scale B" title="Interface">
          Product surfaces: the workflow portal, workbenches and studio chrome. Fixed sizes, because an application
          does not reflow its type with the window.
        </SectionTitle>
        <RoleRows rows={INTERFACE} {...scope} />
      </section>

      <section>
        <SectionTitle kicker="Reading" title="Prose and measure">
          Long-form text goes inside Prose, which sets the reading size, caps the line length and spaces the blocks. The
          count below is measured from the rendered lines (last line of each paragraph left out). Target for Latin
          scripts: 60 to 72 characters.
        </SectionTitle>
        <ProseSample {...scope} siteWorld={siteWorld} />
      </section>

      <Stress {...scope} copy={stress} siteWorld={siteWorld} />

      <section>
        <SectionTitle kicker="Numerals" title="Numbers that line up">
          Anything that updates, sits in a column or is compared uses fixed-width digits. Add nums-tabular, or use a
          role that includes it (type-metric, type-ui-data, type-ui-metric).
        </SectionTitle>
        <div dir="ltr" lang="en" className="grid gap-4 md:grid-cols-2">
          {[
            ['Proportional (default)', ''],
            ['Tabular (nums-tabular)', 'nums-tabular'],
          ].map(([label, cls]) => (
            <div key={label} className="surface-panel rounded-2xl p-5">
              <div className="type-ui-meta mb-3 text-[var(--muted-foreground)]">{label}</div>
              <div className={`type-ui-heading ${cls} space-y-1 text-end`}>
                <div>1,111.11</div>
                <div>9,870.40</div>
                <div>24,001.07</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle kicker="Composition" title="Adjusting a role">
          A role is a starting point. A single-property utility placed beside it still wins, so weight, colour or family
          can be changed without leaving the scale. Size, line height and tracking stay with the role.
        </SectionTitle>
        <div dir="ltr" lang="en" className="surface-panel space-y-4 rounded-2xl p-5" data-testid="type-overrides">
          {[
            ['type-micro', 'type-micro', 'Illustrative figure', undefined],
            ['type-micro font-bold', 'type-micro font-bold', 'Illustrative figure', 'weight'],
            ['type-micro font-mono', 'type-micro font-mono', 'REQ-20418', 'family'],
            ['type-body-sm leading-none', 'type-body-sm leading-none', 'Tight single line', 'leading'],
            ['type-micro uppercase tracking-wider', 'type-micro uppercase tracking-wider', 'Status', 'tracking'],
            ['type-body md:type-lead', 'type-body md:type-lead', 'Grows at the medium tier', 'variant'],
          ].map(([label, cls, sample, probe]) => (
            <div key={label} className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <span className="type-ui-data w-64 text-[var(--muted-foreground)]">{label}</span>
              <span className={cls} data-probe={probe}>
                {sample}
              </span>
            </div>
          ))}
        </div>
      </section>
    </WorldScope>
  );
}

type ScopeProps = { world: WorldId; appearance: ResolvedAppearance; locale: Locale };

/* ── Families ─────────────────────────────────────────────── */

function FamilyCard({
  world,
  appearance,
  locale,
  role,
  variant,
  use,
  mono,
}: ScopeProps & { role: string; variant: TextVariant; use: string; mono?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const fonts = useFontsVersion();
  const [info, setInfo] = useState<{
    stack: string;
    intended: FamilyInfo | null;
    rendered: string | null;
    missing: string[];
  } | null>(null);
  const sample = mono ? FAMILY_SAMPLES.mono : locale === 'ar' ? FAMILY_SAMPLES.arabic : FAMILY_SAMPLES.latin;
  const letters = mono ? 'Il1O0' : locale === 'ar' ? 'أبجد' : 'RagQy';
  const needed = mono ? '{}[]<>=|_~^' : COVERAGE[locale];

  useEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>('[data-family-probe]');
    if (!el) return;
    let alive = true;
    loadFontsFor([el]).then(async () => {
      const cs = getComputedStyle(el);
      const intended = intendedFamily(cs.fontFamily, letters);
      const missing = intended ? await missingGlyphs(intended.name, cs.fontWeight, needed) : [];
      if (alive) setInfo({ stack: cs.fontFamily, intended, rendered: renderedFamily(cs.fontFamily, letters), missing });
    });
    return () => {
      alive = false;
    };
  }, [world, appearance, locale, fonts, letters, needed]);

  const fallback = info && info.intended && info.rendered !== info.intended.name;

  return (
    <div ref={ref} className="surface-panel space-y-3 rounded-2xl p-5">
      <div dir="ltr" lang="en">
        <div className="type-ui-heading">{role}</div>
        <div className="type-ui-meta text-[var(--muted-foreground)]">{use}</div>
      </div>
      <LangScope world={world} appearance={appearance} locale={mono ? 'en' : locale}>
        <div className={`${TEXT_VARIANTS[variant].cls} ${variant === 'kicker' ? 'editorial-kicker' : ''}`} data-family-probe>
          {sample}
        </div>
      </LangScope>
      <dl dir="ltr" lang="en" className="type-ui-meta grid grid-cols-[7rem_minmax(0,1fr)] gap-x-3 gap-y-1">
        <dt className="text-[var(--muted-foreground)]">Face</dt>
        <dd>
          {!info ? (
            '…'
          ) : fallback ? (
            <Verdict pass={false}>
              {info.intended?.name}, not loaded yet: drawing in {info.rendered ?? 'a system font'}
            </Verdict>
          ) : (
            info.intended?.name ?? info.rendered ?? 'system font'
          )}
        </dd>
        <dt className="text-[var(--muted-foreground)]">Weights</dt>
        <dd>{info?.intended ? weightsLabel(info.intended.weights) : '…'}</dd>
        <dt className="text-[var(--muted-foreground)]">Coverage</dt>
        <dd>
          {!info ? (
            '…'
          ) : info.missing.length ? (
            <Verdict pass={false}>
              lacks {info.missing.join(' ')}: drawn by the next face in the stack
            </Verdict>
          ) : (
            <Verdict pass>every letter this language needs</Verdict>
          )}
        </dd>
        <dt className="text-[var(--muted-foreground)]">Stack</dt>
        <dd className="break-words text-[var(--muted-foreground)]">{info?.stack ?? '…'}</dd>
      </dl>
    </div>
  );
}

/* ── Role rows ────────────────────────────────────────────── */

function RoleRows({ rows, world, appearance, locale }: ScopeProps & { rows: RoleSample[] }) {
  return (
    <LangScope world={world} appearance={appearance} locale={locale}>
      {rows.map((row) => (
        <RoleRow key={row.variant} row={row} world={world} appearance={appearance} locale={locale} />
      ))}
    </LangScope>
  );
}

function useRoleReport(ref: React.RefObject<HTMLElement | null>, deps: unknown[]) {
  const fonts = useFontsVersion();
  const [report, setReport] = useState<{ figures: string; face: string; notes: string[] }>({
    figures: '',
    face: '',
    notes: [],
  });

  useEffect(() => {
    const el = ref.current?.firstElementChild as HTMLElement | null;
    if (!el) return;
    const read = () => {
      const cs = getComputedStyle(el);
      const size = parseFloat(cs.fontSize);
      const line = parseFloat(cs.lineHeight);
      const track = parseFloat(cs.letterSpacing);
      const parts = [
        `${Math.round(size * 10) / 10}/${Number.isNaN(line) ? 'normal' : Math.round(line * 10) / 10}`,
        cs.fontWeight,
      ];
      if (!Number.isNaN(track) && track !== 0) parts.push(`${Math.round((track / size) * 1000) / 1000}em`);
      if (cs.textTransform !== 'none') parts.push(cs.textTransform);
      const sample = (el.textContent ?? '').replace(/[\s\d.,:%·→←–-]/g, '').slice(0, 12) || 'Aa';
      const family = intendedFamily(cs.fontFamily, sample);
      const notes: string[] = [];
      const weight = weightNote(cs, family);
      if (weight) notes.push(weight);
      const floor = floorFor(el);
      if (size < floor - 0.05) notes.push(`${Math.round(size * 10) / 10}px is under the ${floor}px floor`);
      setReport({ figures: parts.join(' · '), face: family?.name ?? 'system font', notes });
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, fonts]);

  return report;
}

function RoleRow({ row, world, appearance, locale }: ScopeProps & { row: RoleSample }) {
  const ref = useRef<HTMLDivElement>(null);
  const report = useRoleReport(ref, [world, appearance, locale, row.variant]);
  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-[var(--border-subtle)] py-5 md:grid-cols-[15rem_minmax(0,1fr)]">
      <div dir="ltr" lang="en" className="space-y-1">
        <div className="type-ui-data text-[var(--foreground)]">{TEXT_VARIANTS[row.variant].cls}</div>
        <div className="type-ui-meta nums-tabular text-[var(--muted-foreground)]">
          {report.figures} · {report.face}
        </div>
        {report.notes.map((note) => (
          <div key={note} className="type-ui-meta">
            <Verdict pass={false}>{note}</Verdict>
          </div>
        ))}
        <div className="type-ui-meta text-[var(--muted-foreground)]">{row.use}</div>
      </div>
      <div ref={ref} className="min-w-0">
        <Text variant={row.variant} as="div">
          {row.sample[locale]}
        </Text>
      </div>
    </div>
  );
}

/* ── Prose ────────────────────────────────────────────────── */

function ProseSample({ world, appearance, locale, siteWorld }: ScopeProps & { siteWorld: WorldId }) {
  const ref = useRef<HTMLDivElement>(null);
  const fonts = useFontsVersion();
  const [measure, setMeasure] = useState<ReturnType<typeof charsPerLine>>(null);
  const copy = PROSE[locale];

  useEffect(() => {
    const read = () => {
      const prose = ref.current?.querySelector('.alux-prose');
      setMeasure(prose ? charsPerLine(prose) : null);
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [world, appearance, locale, fonts]);

  const latin = locale !== 'ar';
  const inRange = measure ? measure.average >= 60 && measure.average <= 72 : null;

  return (
    <div className="surface-panel space-y-4 rounded-3xl p-6 md:p-10">
      <div ref={ref}>
        <LangScope world={world} appearance={appearance} locale={locale}>
          <Prose>
            <p>{copy.opening}</p>
            <h2>{copy.heading}</h2>
            <p>
              {copy.beforeLink}
              <a href="#prose-note">{copy.link}</a>
              {copy.afterLink}
            </p>
            <ul>
              {copy.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <blockquote>{copy.quote}</blockquote>
            <h3>{copy.subheading}</h3>
            <p id="prose-note">
              {copy.beforeCode}
              <code dir="ltr">Explore</code>
              {copy.afterCode}
            </p>
          </Prose>
        </LangScope>
      </div>
      <p dir="ltr" lang="en" className="type-ui-meta border-t border-[var(--border-subtle)] pt-3">
        {!measure ? (
          'Measuring…'
        ) : (
          <Verdict pass={latin ? inRange : null}>
            {Math.round(measure.average)} characters per line on average ({measure.min}–{measure.max}, {measure.lines}{' '}
            full lines){latin ? ', target 60–72' : ''}.
          </Verdict>
        )}
        {world !== siteWorld && (
          <span className="text-[var(--muted-foreground)]">
            {' '}
            Link and quote styling in prose follows the site&apos;s world ({WORLD_NAMES[siteWorld]}).
          </span>
        )}
      </p>
    </div>
  );
}
