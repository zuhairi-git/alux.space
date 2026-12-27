'use client';

import React, { useEffect, useRef, useState, type RefObject } from 'react';
import { Button, Icon, Segmented } from '@/design-system';
import type { PromptForgeCopy } from '@/content/portfolio/promptforge/demo';
import type { Spec } from './spec';

type Step = 'review' | 'confirm' | 'done';

const STATUS = {
  briefing: { icon: 'trending_up', color: 'var(--color-success)' },
  alert: { icon: 'warning', color: 'var(--color-warning)' },
  approval: { icon: 'hourglass_top', color: 'var(--color-info)' },
  checkout: { icon: 'shopping_bag', color: 'var(--color-success)' },
} as const;

/** Where the screen stands. A confirmation adds a step, so the rule can be seen before anything is pressed. */
function Flow({ step, confirm, copy }: { step: Step; confirm: boolean; copy: PromptForgeCopy }) {
  const steps: Step[] = confirm ? ['review', 'confirm', 'done'] : ['review', 'done'];
  return (
    <ol aria-label={copy.flowLabel} className="flex flex-wrap items-center gap-x-3 gap-y-1 type-lead">
      {steps.map((each, index) => (
        <li key={each} aria-current={each === step ? 'step' : undefined} className="flex items-center gap-3">
          {index > 0 && <Icon name="arrow_forward" size="xs" className="rtl-mirror" />}
          <span className={each === step ? 'font-semibold' : ''}>
            <span className="mark-sweep">{copy.flow[each]}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * A working screen drawn from the specification. Every length, radius and
 * colour below is read from `spec`. It is a product being shown, so it keeps
 * the PromptForge palette (`data-prototype`) and not the look of this site.
 */
export default function Preview({
  spec,
  copy,
  panel,
}: {
  spec: Spec;
  copy: PromptForgeCopy;
  panel: RefObject<HTMLDivElement | null>;
}) {
  const [step, setStep] = useState<Step>('review');
  const [choice, setChoice] = useState('0');
  const [sourceOpen, setSourceOpen] = useState(false);
  const primary = useRef<HTMLButtonElement>(null);
  const message = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);

  // Focus follows the step the visitor took, so the new text is read out
  // and the keyboard never lands on a button that is gone.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    (step === 'review' ? primary.current : message.current)?.focus();
  }, [step]);

  const go = (next: Step) => {
    moved.current = true;
    setStep(next);
  };

  const { colors, sizes, layout } = spec;
  const intent = copy.intents[spec.component];
  const status = STATUS[spec.component];
  const cues = new Set(spec.statusCues);
  const detail = intent.choice.options[Number(choice)].detail;
  const inHeader = layout.actions === 'header-end';

  const button: React.CSSProperties = {
    height: 'auto',
    minHeight: sizes.control,
    borderRadius: sizes.controlRadius,
    paddingBlock: 2,
  };
  const filled: React.CSSProperties = { ...button, background: colors.accent, color: colors.onAccent };
  const outlined: React.CSSProperties = { ...button, border: `1px solid ${colors.border}`, color: 'var(--foreground)' };
  const wide = layout.actions === 'floating-bottom' ? 'w-full' : 'px-3!';

  const start = (
    <Button
      ref={primary}
      type="button"
      variant="tertiary"
      size="sm"
      onClick={() => go(spec.action.confirm ? 'confirm' : 'done')}
      className={wide}
      style={filled}
      data-pf="action"
    >
      {intent.actions[spec.tone]}
    </Button>
  );

  const answer = (
    <div className="space-y-3">
      <p ref={message} tabIndex={-1} data-pf="message" className="type-ui-body font-semibold focus:outline-none">
        {step === 'confirm' ? intent.confirm : intent.done}
      </p>
      <div
        className={
          layout.actions === 'floating-bottom' ? 'flex flex-col' : 'flex flex-wrap justify-end'
        }
        style={{ gap: Math.max(8, sizes.gap / 2) }}
      >
        <Button type="button" variant="tertiary" size="sm" onClick={() => go('review')} className={wide} style={outlined}>
          {step === 'confirm' ? copy.back : copy.again}
        </Button>
        {step === 'confirm' && (
          <Button type="button" variant="tertiary" size="sm" onClick={() => go('done')} className={wide} style={filled}>
            {intent.confirmAction}
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <Flow step={step} confirm={spec.action.confirm} copy={copy} />

      <div
        ref={panel}
        data-pf="panel"
        data-project="promptforge"
        data-prototype=""
        data-actions={layout.actions}
        role="group"
        aria-label={intent.title}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && step === 'confirm') go('review');
        }}
        className={`mx-auto w-full overflow-hidden transition-[border-radius] duration-200 motion-reduce:transition-none ${
          inHeader ? 'max-w-2xl' : 'max-w-sm'
        }`}
        style={{
          background: colors.surface,
          border: `1px solid ${colors.border}`,
          borderRadius: sizes.panelRadius,
        }}
      >
        <header
          className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${
            layout.title === 'center' ? 'justify-center text-center' : 'justify-between text-start'
          } ${inHeader ? 'border-b border-[var(--border-subtle)]' : ''}`}
          style={{ paddingInline: sizes.padding, paddingBlock: inHeader ? sizes.gap : sizes.padding, paddingBlockEnd: inHeader ? sizes.gap : 0 }}
        >
          <h5 className="min-w-0 type-ui-heading wrap-anywhere">{intent.title}</h5>
          {inHeader && step === 'review' && start}
        </header>

        {inHeader && step !== 'review' && (
          <div className="border-b border-[var(--border-subtle)] bg-[var(--surface-2)]" style={{ padding: sizes.padding }}>
            {answer}
          </div>
        )}

        <div
          className={`grid ${inHeader ? '@2xl/demo:grid-cols-2' : ''}`}
          style={{ gap: sizes.gap, padding: sizes.padding }}
        >
          <p className={`type-ui-body ${inHeader ? '@2xl/demo:col-span-2' : ''}`} style={{ color: colors.textSecondary }}>
            {intent.messages[spec.tone]}
          </p>

          <div
            className="flex flex-col items-start bg-[var(--surface-2)]"
            style={{ gap: sizes.gap / 2, padding: sizes.gap, borderRadius: Math.min(sizes.panelRadius / 2, 14) }}
          >
            <span className="max-w-full type-ui-metric nums-tabular wrap-anywhere text-[var(--foreground)]" dir="auto">
              {intent.value}
            </span>
            <span className="flex items-start gap-2 type-ui-label text-[var(--foreground)]" data-cues={spec.statusCues.join(' ')}>
              {cues.has('icon') ? (
                <Icon name={status.icon} size="sm" className="mt-0.5" style={{ color: status.color }} />
              ) : (
                <span
                  aria-hidden="true"
                  className="mt-1 size-2.5 shrink-0 rounded-full"
                  style={{ background: status.color }}
                />
              )}
              <span className="min-w-0">
                {cues.has('text') && <strong className="font-semibold">{intent.status}: </strong>}
                {intent.change}
              </span>
            </span>
          </div>

          <div
            className="flex flex-col items-start"
            style={
              {
                gap: sizes.gap / 2,
                '--pf-control': `${sizes.control}px`,
                '--pf-radius': `${sizes.controlRadius}px`,
                '--pf-border': colors.border,
                '--pf-selected': colors.sourceSurface,
              } as React.CSSProperties
            }
          >
            <Segmented
              label={intent.choice.label}
              options={intent.choice.options.map((option, index) => ({ value: `${index}`, label: option.label }))}
              value={choice}
              onChange={setChoice}
              className="gap-x-1! rounded-[calc(var(--pf-radius)+4px)] border border-[var(--pf-border)] p-[3px] [&_.mark-sweep]:bg-none! [&_.mark-sweep]:text-[var(--foreground)]! [&>button]:min-h-[var(--pf-control)]! [&>button]:justify-center [&>button]:rounded-[var(--pf-radius)]! [&>button]:px-3.5 [&>button[aria-checked=true]]:bg-[var(--pf-selected)]"
            />
            <p className="type-ui-body" data-pf="detail">
              {detail}
            </p>
          </div>

          <div className={`flex flex-col items-start ${inHeader ? '@2xl/demo:col-span-2' : ''}`} style={{ gap: sizes.gap / 2 }}>
            <Button
              type="button"
              variant="tertiary"
              size="sm"
              aria-expanded={sourceOpen}
              onClick={() => setSourceOpen(!sourceOpen)}
              rightIcon={<Icon name={sourceOpen ? 'expand_less' : 'expand_more'} size="xs" />}
              className="type-ui-meta! px-3! text-start"
              style={{
                ...button,
                minHeight: sizes.smallest,
                paddingBlock: 0,
                background: colors.sourceSurface,
                color: colors.sourceText,
              }}
              data-pf="source"
            >
              {intent.source.label}
            </Button>
            {sourceOpen && (
              <p className="type-ui-label" style={{ color: colors.textSecondary }} data-pf="source-detail">
                {intent.source.detail}
              </p>
            )}
          </div>
        </div>

        {layout.actions === 'floating-bottom' && (
          <div style={{ padding: sizes.padding / 2, paddingBlockStart: 0 }}>
            <div
              className="surface-elevated"
              style={{ padding: 8, borderRadius: sizes.panelRadius - sizes.padding / 4 }}
            >
              {step === 'review' ? start : <div className="p-2">{answer}</div>}
            </div>
          </div>
        )}
        {layout.actions === 'docked-bottom' && (
          <div
            className="border-t border-[var(--border-strong)] bg-[var(--surface-2)]"
            style={{ paddingInline: sizes.padding, paddingBlock: sizes.gap }}
          >
            {step === 'review' ? <div className="flex justify-end">{start}</div> : answer}
          </div>
        )}
      </div>
    </div>
  );
}
