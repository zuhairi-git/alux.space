'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Alert, Button, Card, Icon, Input } from '@/design-system';
import type { SampleCopy } from '@/content/portfolio/axiom/demo';
import { tokenColor } from '@/utils/color-contrast';
import type { ComponentId, PartId } from './model';
import { toValue } from './remedy';

interface SpecimenProps {
  copy: SampleCopy;
  /** Pressing a button in the preview inspects that button. */
  onInspect: (part: PartId) => void;
}

/**
 * On a small screen the design system lets a long label wrap inside its button
 * (src/design-system/controls.css). The preview is as narrow as a small screen
 * on every device, so its buttons follow that rule everywhere.
 */
const WRAPS = 'h-auto! py-1 min-h-[var(--btn-height-md)] max-w-full wrap-anywhere';

function ButtonSpecimen({ copy, onInspect }: SpecimenProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        data-part="primary"
        className={WRAPS}
        onClick={() => onInspect('primary')}
        rightIcon={<Icon name="arrow_forward" size="sm" className="rtl-mirror" />}
      >
        {copy.button.primary}
      </Button>
      <Button data-part="secondary" variant="secondary" className={WRAPS} onClick={() => onInspect('secondary')}>
        {copy.button.secondary}
      </Button>
    </div>
  );
}

function CardSpecimen({ copy }: SpecimenProps) {
  return (
    <Card className="w-full max-w-md" contentClassName="overflow-visible! p-5 gap-2">
      <h5 data-part="title" className="type-ui-heading text-[var(--foreground)]">
        {copy.card.title}
      </h5>
      <p data-part="body" className="type-ui-body text-[var(--muted-foreground)]">
        {copy.card.body}
      </p>
    </Card>
  );
}

/** The field works: a colour token typed into it is looked up in the preview. */
function InputSpecimen({ copy }: SpecimenProps) {
  const scope = useRef<HTMLDivElement>(null);
  const [name, setName] = useState('--surface-1');
  const [value, setValue] = useState<string | null | undefined>(undefined);
  const token = name.trim();

  // After every render, because the answer also changes with the condition and
  // the theme. Setting the same string again does not render again.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!scope.current || token === '') return setValue(undefined);
    const colour = /^--[\w-]+$/.test(token) ? tokenColor(scope.current, token) : null;
    setValue(colour && toValue(colour));
  });

  return (
    <div ref={scope} className="w-full max-w-sm space-y-2">
      <Input
        type="text"
        label={copy.input.label}
        placeholder={copy.input.placeholder}
        value={name}
        // A token starts with two dashes, which right-to-left text would put behind its name.
        dir={name ? 'ltr' : undefined}
        onChange={(event) => setName(event.target.value)}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
      />
      <p role="status" className="flex flex-wrap items-center gap-2 type-ui-meta text-[var(--muted-foreground)]">
        {value ? (
          <>
            <span
              aria-hidden="true"
              className="size-4 shrink-0 border border-[var(--foreground)]"
              style={{ background: value }}
            />
            <span>{copy.input.found}</span>
            <code dir="ltr">{value}</code>
          </>
        ) : (
          // The line keeps its height while there is nothing to say.
          <span>{value === null ? copy.input.missing : '\u00A0'}</span>
        )}
      </p>
    </div>
  );
}

function AlertSpecimen({ copy }: SpecimenProps) {
  return (
    <Alert variant="success" title={copy.alert.title} className="w-full max-w-md">
      {copy.alert.body}
    </Alert>
  );
}

/**
 * The panel of Modal, without the page overlay and the focus trap. The real
 * one is drawn on top of the page, outside the preview, where neither the
 * condition nor the inspector could reach it.
 */
function DialogSpecimen({ copy, onInspect }: SpecimenProps) {
  return (
    <div
      role="group"
      aria-label={copy.dialog.title}
      className="ds-dialog relative w-full max-w-sm rounded-[var(--radius-2xl)] shadow-xl bg-[var(--background)] border border-[var(--card-border)]"
    >
      <h5
        data-part="title"
        className="px-6 py-4 border-b border-[var(--card-border)] type-ui-heading text-[var(--foreground)]"
      >
        {copy.dialog.title}
      </h5>
      <div className="px-6 py-4 space-y-4">
        <p data-part="body" className="type-ui-body text-[var(--muted-foreground)]">
          {copy.dialog.body}
        </p>
        <div className="flex flex-wrap justify-end gap-3">
          <Button data-part="cancel" variant="secondary" className={WRAPS} onClick={() => onInspect('cancel')}>
            {copy.dialog.cancel}
          </Button>
          <Button data-part="confirm" className={WRAPS} onClick={() => onInspect('confirm')}>
            {copy.dialog.confirm}
          </Button>
        </div>
      </div>
    </div>
  );
}

const SPECIMENS: Record<ComponentId, React.ComponentType<SpecimenProps>> = {
  button: ButtonSpecimen,
  card: CardSpecimen,
  input: InputSpecimen,
  alert: AlertSpecimen,
  dialog: DialogSpecimen,
};

export default function Specimen({ component, ...props }: SpecimenProps & { component: ComponentId }) {
  const Component = SPECIMENS[component];
  return <Component {...props} />;
}
