'use client';

import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { LiveRegion, Segmented } from '@/design-system';
import { samples, workbench } from '@/content/portfolio/axiom/demo';
import { localize } from '@/content/schema';
import Inspector from './axiom-workbench/Inspector';
import { measure, type Reading } from './axiom-workbench/measure';
import {
  COMPONENTS,
  CONDITIONS,
  PARTS,
  visionOf,
  WEAKENED,
  type ComponentId,
  type ConditionId,
  type PartId,
} from './axiom-workbench/model';
import Preview from './axiom-workbench/Preview';
import { findRemedy, type Remedy } from './axiom-workbench/remedy';
import Repair, { type AppliedRepair } from './axiom-workbench/Repair';
import { Note } from './parts';
import type { DemoProps } from './index';

/** Reads a chosen part or, while nothing is chosen, the first one that fails. */
const inspected = (reading: Reading | null, picked: PartId | null) =>
  reading?.parts.find((part) => part.id === picked) ??
  reading?.parts.find((part) => !part.pass) ??
  reading?.parts[0] ??
  null;

/** A choice with its name in front of it. The group names itself for assistive technology. */
function Choice({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-x-6 @2xl/demo:grid-cols-[8rem_minmax(0,1fr)]">
      <p aria-hidden="true" className="flex items-center type-body-sm text-quiet @2xl/demo:h-11">
        {label}
      </p>
      {children}
    </div>
  );
}

/**
 * A component of the design system, rendered for real under one condition,
 * and an inspector that measures what was rendered. The server sends the
 * preview with an empty inspector; the figures are read once it is on screen.
 */
export default function AxiomWorkbench({ locale }: DemoProps) {
  const copy = localize(workbench, locale);
  const [component, setComponent] = useState<ComponentId>('button');
  const [condition, setCondition] = useState<ConditionId>('default');
  const [picked, setPicked] = useState<PartId | null>(null);
  const [applied, setApplied] = useState<AppliedRepair[]>([]);
  const [measured, setMeasured] = useState<Reading | null>(null);
  const [remedy, setRemedy] = useState<Remedy | null>(null);
  const [used, setUsed] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  // The page's own language, or the other writing direction as a condition.
  const pageLanguage = ['ar', 'fa'].includes(locale) ? 'ar' : locale === 'fi' ? 'fi' : 'en';
  const otherLanguage = pageLanguage === 'ar' ? 'en' : 'ar';
  const language = condition === 'direction' ? otherLanguage : pageLanguage;

  const fixes = useMemo(() => Object.assign({}, ...applied.map((entry) => entry.css)), [applied]);
  const reading = measured?.key === `${component}/${condition}` ? measured : null;
  const selected = inspected(reading, picked);

  // Before paint, so a condition and its figures appear together.
  useLayoutEffect(() => {
    const node = stage.current;
    if (!node) return;
    let width = node.clientWidth;
    const read = () => setMeasured(measure(node, component, condition));
    read();

    const resize = new ResizeObserver(() => {
      if (node.clientWidth === width) return;
      width = node.clientWidth;
      read();
    });
    resize.observe(node);

    // Another theme has other tokens, so repairs made for this one no longer apply.
    const theme = new MutationObserver(() => {
      setApplied([]);
      requestAnimationFrame(read);
    });
    theme.observe(document.documentElement, { attributeFilter: ['data-world', 'data-appearance', 'class'] });

    document.fonts.addEventListener('loadingdone', read);
    return () => {
      resize.disconnect();
      theme.disconnect();
      document.fonts.removeEventListener('loadingdone', read);
    };
  }, [component, condition, fixes]);

  useLayoutEffect(() => {
    setRemedy(selected && page.current ? findRemedy(selected, visionOf(condition), page.current) : null);
  }, [selected, condition]);

  // The outline in the preview: these elements belong to the components, so it is set from outside.
  useLayoutEffect(() => {
    const spec = PARTS[component].find((entry) => entry.id === selected?.id);
    const el = spec && stage.current?.querySelector(spec.selector);
    el?.setAttribute('data-inspected', '');
    return () => el?.removeAttribute('data-inspected');
  }, [component, selected?.id]);

  const start = (next: () => void) => {
    next();
    setPicked(null);
    setApplied([]);
    setUsed(true);
  };

  const apply = () => {
    if (!remedy || !selected) return;
    setApplied((entries) => [...entries, { ...remedy, part: selected.id }]);
    setPicked(null);
    setUsed(true);
  };

  const undo = () => {
    setApplied((entries) => entries.slice(0, -1));
    setPicked(null);
  };

  const failing = reading?.parts.filter((part) => !part.pass).length ?? 0;
  const summary =
    used && reading
      ? `${copy.components[component]}, ${copy.conditions[condition]}. ${copy.summary} ${failing} / ${reading.parts.length}.`
      : '';
  // Whichever of the weakened tokens the current theme draws this component with.
  const weakened =
    WEAKENED[component].find(({ token }) => reading?.parts.some((part) => part.inkToken?.name === token)) ??
    WEAKENED[component][0];

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <Choice label={copy.component}>
          <Segmented
            size="lg"
            label={copy.component}
            options={COMPONENTS.map((value) => ({ value, label: copy.components[value] }))}
            value={component}
            onChange={(value) => start(() => setComponent(value))}
          />
        </Choice>
        <Choice label={copy.condition}>
          <Segmented
            size="lg"
            label={copy.condition}
            options={CONDITIONS.map((value) => ({ value, label: copy.conditions[value] }))}
            value={condition}
            onChange={(value) => start(() => setCondition(value))}
          />
        </Choice>
        <LiveRegion message={summary} />
        <p className="type-body-sm measure-reading text-quiet">
          {copy.notes[condition]}
          {condition === 'lowContrast' && (
            <>
              {' '}
              <code dir="ltr" className="inline-block type-ui-data text-foreground">
                {weakened.token}
              </code>
              .
            </>
          )}
          {component === 'dialog' && ` ${copy.notes.dialog}`}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-14 gap-y-10 @3xl/demo:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <Preview
          label={copy.preview}
          component={component}
          condition={condition}
          copy={localize(samples, language)}
          language={language}
          rtl={language === 'ar'}
          fixes={fixes}
          onInspect={setPicked}
          pageRef={page}
          stageRef={stage}
        />
        <Inspector
          copy={copy}
          specs={PARTS[component]}
          reading={reading}
          selected={selected}
          onSelect={setPicked}
        />
      </div>

      <Repair
        copy={copy}
        measured={reading !== null}
        part={selected && !selected.pass ? selected : null}
        remedy={remedy}
        applied={applied}
        parts={reading?.parts ?? []}
        onApply={apply}
        onUndo={undo}
      />

      <Note>
        <p>{copy.disclosure}</p>
      </Note>
    </div>
  );
}
