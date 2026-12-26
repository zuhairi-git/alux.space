'use client';

import React from 'react';
import type { SampleCopy } from '@/content/portfolio/axiom/demo';
import { conditionStyles, visionOf, type ComponentId, type ConditionId, type PartId } from './model';
import Specimen from './Specimens';
import { filterValues } from './vision';

interface PreviewProps {
  label: string;
  component: ComponentId;
  condition: ConditionId;
  copy: SampleCopy;
  language: string;
  rtl: boolean;
  /** Repairs the visitor has applied, as custom properties. */
  fixes: Record<string, string>;
  onInspect: (part: PartId) => void;
  /** Outside the condition: tokens still have their own values here. */
  pageRef: React.Ref<HTMLDivElement>;
  /** Inside it: what is seen, and what is measured. */
  stageRef: React.Ref<HTMLDivElement>;
}

/**
 * One component of the design system, rendered under one condition. All of a
 * condition is markup and style, so the server sends the finished preview.
 */
export default function Preview({
  label,
  component,
  condition,
  copy,
  language,
  rtl,
  fixes,
  onInspect,
  pageRef,
  stageRef,
}: PreviewProps) {
  const { outer, inner } = conditionStyles(component, condition);
  const vision = visionOf(condition);

  return (
    <div
      ref={pageRef}
      role="group"
      aria-label={label}
      data-condition={condition}
      lang={language}
      dir={rtl ? 'rtl' : 'ltr'}
      style={outer}
      className="h-full transition-none!"
    >
      {vision && (
        <svg aria-hidden="true" focusable="false" className="absolute size-0">
          <filter id={`axiom-${vision}`}>
            <feColorMatrix type="matrix" values={filterValues(vision)} />
          </filter>
        </svg>
      )}
      {/* Transitions are off, here and above: the figures are read at once, and a
          colour or text size half way through a change belongs to no condition. */}
      <div
        ref={stageRef}
        data-stage=""
        style={{ ...inner, ...fixes, filter: vision ? `url(#axiom-${vision})` : undefined } as React.CSSProperties}
        className="h-full min-h-72 rounded-2xl border border-[var(--border-subtle)] bg-[var(--background)] p-5 @2xl/demo:p-8 flex items-center [justify-content:safe_center] overflow-x-auto transition-none! [&_*]:transition-none! [&_[data-inspected]]:outline-2 [&_[data-inspected]]:outline-dashed [&_[data-inspected]]:outline-offset-4 [&_[data-inspected]]:outline-[var(--project-accent)]"
      >
        {/* A new component starts from its own state, not from the one before. */}
        <Specimen key={component} component={component} copy={copy} onInspect={onInspect} />
      </div>
    </div>
  );
}
