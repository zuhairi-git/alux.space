'use client';

import React, { useEffect, useRef, useState } from 'react';
import Text, { TEXT_VARIANTS, type TextVariant } from '@/components/ui/Text';
import Prose from '@/components/ui/Prose';
import type { Locale } from '@/i18n';
import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import WorldScope from '../shared/WorldScope';
import { marked } from '@/utils/marked';
import type { StressCopy } from './copy';
import {
  charsPerLine,
  TEXT_FLOOR,
  intendedFamily,
  isArabicScript,
  loadFontsFor,
  missingGlyphs,
  renderedFamily,
  weightNote,
  weightsLabel,
  type FamilyInfo,
} from './measure';
import { COVERAGE, EDITORIAL, FAMILY_SAMPLES, INTERFACE, PROSE, type RoleSample } from './samples';
import { LangScope, SectionTitle, Verdict, WORLD_NAMES, useFontsVersion } from './shared';
import Stress from './Stress';

interface Props {
  world: WorldId;
  appearance: ResolvedAppearance;
  locale: Locale;
  stress: StressCopy;
  siteWorld: WorldId;
  /** Another world, or another light, than the page around it. */
  elsewhere: boolean;
}

/** One world, in depth: its faces, both scales, prose, stress tests, numerals. */
export default function Detail({ world, appearance, locale, stress, siteWorld, elsewhere }: Props) {
  const scope = { world, appearance, locale };
  return (
    <WorldScope world={world} appearance={appearance} className="guide-room space-y-24" data-elsewhere={elsewhere || undefined}>
      <section>
        <SectionTitle title={`The faces of ${WORLD_NAMES[world]}`}>
          Read from the browser, in the language chosen above. A component asks for a role (heading, text, kicker or
          mono), never for a typeface by name.
        </SectionTitle>
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          <FamilyCard {...scope} role="Heading" variant="h3" use="Titles and headings" />
          <FamilyCard {...scope} role="Text" variant="body" use="Body, interface and reading" />
          <FamilyCard {...scope} role="Kicker" variant="kicker" use="A few words beside a title" />
          <FamilyCard {...scope} role="Mono" variant="ui-data" use="Code, ids and data" mono />
        </div>
      </section>

      <section>
        <SectionTitle title="Pages and articles">
          The larger sizes grow with the window, from 390 to 1440 pixels. A warning means that the face does not have the
          weight the role asks for, or that the text is smaller than 14 pixels.
        </SectionTitle>
        <RoleRows rows={EDITORIAL} {...scope} />
      </section>

      <section>
        <SectionTitle title="Tools and forms">
          Fixed sizes, because a tool does not change its type with the window.
        </SectionTitle>
        <RoleRows rows={INTERFACE} {...scope} />
      </section>

      <section>
        <SectionTitle title="Long text">
          Articles go inside Prose, which sets the reading size, ends the lines and spaces the blocks. The count under the
          text is measured from the lines on the screen, without the last line of each paragraph. The target for the Latin
          languages is 60 to 72 characters.
        </SectionTitle>
        <ProseSample {...scope} siteWorld={siteWorld} />
      </section>

      <Stress {...scope} copy={stress} siteWorld={siteWorld} />

      <section>
        <SectionTitle title="Numbers that line up">
          Numbers that change, stand in a column or are compared use digits of one width. Add nums-tabular, or use a role
          that includes it: type-metric, type-ui-data or type-ui-metric.
        </SectionTitle>
        <div dir="ltr" lang="en" className="grid gap-x-8 gap-y-10 md:grid-cols-2">
          {[
            ['Without', ''],
            ['With nums-tabular', 'nums-tabular'],
          ].map(([label, cls]) => (
            <div key={label}>
              <h3 className="type-h4 mb-3">{label}</h3>
              <div className={`type-h3 ${cls} text-end`}>
                <div>1,111.11</div>
                <div>9,870.40</div>
                <div>24,001.07</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle title="Changing one thing">
          A class for one property, placed beside a role, wins over it. So the weight, colour or family can change without
          leaving the scale. Size, line height and tracking stay with the role.
        </SectionTitle>
        <div dir="ltr" lang="en" className="ruled-list" data-testid="type-overrides">
          {[
            ['type-micro', 'type-micro', 'Illustrative figure', undefined],
            ['type-micro font-bold', 'type-micro font-bold', 'Illustrative figure', 'weight'],
            ['type-micro font-mono', 'type-micro font-mono', 'REQ-20418', 'family'],
            ['type-body-sm leading-none', 'type-body-sm leading-none', 'Tight single line', 'leading'],
            ['type-body md:type-lead', 'type-body md:type-lead', 'Larger from 768 pixels up', 'variant'],
          ].map(([label, cls, sample, probe]) => (
            <div key={label} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-3">
              <span className="type-ui-data w-64">{label}</span>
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
  const sample = mono ? FAMILY_SAMPLES.mono : isArabicScript(locale) ? FAMILY_SAMPLES.arabic : FAMILY_SAMPLES.latin;
  const letters = mono ? 'Il1O0' : isArabicScript(locale) ? 'أبجد' : 'RagQy';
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
    <div ref={ref} className="space-y-4">
      <div dir="ltr" lang="en">
        <h3 className="type-h4">{role}</h3>
        <p className="type-ui-body text-quiet">{use}</p>
      </div>
      <LangScope world={world} appearance={appearance} locale={mono ? 'en' : locale}>
        <div className={`${TEXT_VARIANTS[variant].cls} wrap-anywhere`} data-family-probe>
          {sample}
        </div>
      </LangScope>
      <dl dir="ltr" lang="en" className="type-ui-body grid grid-cols-[6rem_minmax(0,1fr)] gap-x-3 gap-y-1">
        <dt className="text-quiet">Face</dt>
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
        <dt className="text-quiet">Weights</dt>
        <dd>{info?.intended ? weightsLabel(info.intended.weights) : '…'}</dd>
        <dt className="text-quiet">Coverage</dt>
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
        <dt className="text-quiet">Stack</dt>
        <dd className="wrap-anywhere">{info?.stack ?? '…'}</dd>
      </dl>
    </div>
  );
}

/* ── Role rows ────────────────────────────────────────────── */

function RoleRows({ rows, world, appearance, locale }: ScopeProps & { rows: RoleSample[] }) {
  return (
    <LangScope world={world} appearance={appearance} locale={locale} className="ruled-list">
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
      if (size < TEXT_FLOOR - 0.05) notes.push(`${Math.round(size * 10) / 10}px is smaller than ${TEXT_FLOOR}px`);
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
    <div className="pt-3 pb-8">
      <div dir="ltr" lang="en" className="type-ui-body mb-3 flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <span className="type-ui-data">{TEXT_VARIANTS[row.variant].cls}</span>
        <span>{row.use}</span>
        <span className="nums-tabular text-quiet lg:ms-auto">
          {report.figures} · {report.face}
        </span>
        {report.notes.map((note) => (
          <div key={note} className="w-full">
            <Verdict pass={false}>{note}</Verdict>
          </div>
        ))}
      </div>
      <div ref={ref} className="min-w-0">
        <Text variant={row.variant} as="div" className="wrap-anywhere">
          {marked(row.sample[locale])}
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

  const latin = !isArabicScript(locale);
  const inRange = measure ? measure.average >= 60 && measure.average <= 72 : null;

  return (
    <div className="space-y-8">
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
      <p dir="ltr" lang="en" className="type-ui-body">
        {!measure ? (
          'Measuring…'
        ) : (
          <Verdict pass={latin ? inRange : null}>
            {Math.round(measure.average)} characters per line on average ({measure.min}–{measure.max}, {measure.lines}{' '}
            full lines){latin ? ', target 60–72' : ''}.
          </Verdict>
        )}
        {world !== siteWorld && (
          <span className="text-quiet">
            {' '}
            Link and quote styling in prose follows the site&apos;s world ({WORLD_NAMES[siteWorld]}).
          </span>
        )}
      </p>
    </div>
  );
}
