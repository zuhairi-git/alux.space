import React from 'react';
import Divider from '@/components/ui/Divider';
import Image from 'next/image';
import Button, { ButtonIcon } from '@/components/ui/Button';
import { CAPTION } from '../../shared/caption';
import { DemoLabel } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';

const ICON_BUTTON_SIZES = ['sm', 'md', 'lg'] as const;

const NOTE = `type-ui-meta ${CAPTION}`;

export default function ButtonsSection() {
  return (
    <DemoSection code={`import { Button, ButtonIcon } from '@/design-system';

// Primary — filled, highest emphasis
<Button variant="primary">Save changes</Button>
<Button variant="primary" leftIcon={<ButtonIcon name="add" />}>New project</Button>

// Secondary — outlined, medium emphasis
<Button variant="secondary">Cancel</Button>
<Button variant="secondary" rightIcon={<ButtonIcon name="arrow_forward" />}>View all</Button>

// Tertiary — text-only, low emphasis
<Button variant="tertiary">Learn more</Button>
<Button variant="tertiary" leftIcon={<ButtonIcon name="info" />}>Details</Button>

// Icon-only buttons — tokenized square sizing
<Button variant="icon" size="sm" aria-label="Close"><ButtonIcon name="close" emphasis="icon-only" /></Button>
<Button variant="icon" aria-label="More actions"><ButtonIcon name="more_vert" emphasis="icon-only" /></Button>
<Button variant="icon" size="lg" aria-label="Settings"><ButtonIcon name="settings" emphasis="icon-only" /></Button>

// On-image — glass / overlay plus DS-token icon button styling
<Button variant="glass" leftIcon={<ButtonIcon name="star" />}>Feature</Button>
<Button variant="overlay" leftIcon={<ButtonIcon name="bookmark" />}>Save</Button>
<Button
  variant="icon"
  size="sm"
  aria-label="Share"
  className="border-[var(--btn-overlay-border)] bg-[var(--btn-overlay-bg)] text-[var(--btn-overlay-text)] backdrop-blur-sm hover:bg-[var(--btn-overlay-bg-hover)] hover:border-[var(--btn-overlay-border)]"
>
  <ButtonIcon name="share" emphasis="icon-only" />
</Button>

// States — loading is active (full opacity), disabled is inactive (dimmed)
<Button loading>Saving…</Button>
<Button variant="secondary" loading>Loading…</Button>
<Button disabled>Disabled</Button>`}>
      <div className="space-y-6">
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card-from-bg)] p-5 sm:p-6">
          <div className="space-y-2">
            <h2 className="type-ui-body font-semibold">Button Icon Standard</h2>
            <p className="type-ui-body text-muted-foreground">
              Button icons now inherit tokenized DS sizing from the shared Button component. Use ButtonIcon for authored examples; existing Icon children inside Button slots stay aligned with the same sizing rules.
            </p>
          </div>
        </div>
        <div>
          <DemoLabel>Primary — Filled</DemoLabel>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Save changes</Button>
            <Button variant="primary" leftIcon={<ButtonIcon name="add" />}>New project</Button>
            <Button variant="primary" rightIcon={<ButtonIcon name="arrow_forward" />}>Get started</Button>
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Secondary — Outlined</DemoLabel>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="secondary">Cancel</Button>
            <Button variant="secondary" leftIcon={<ButtonIcon name="download" />}>Export</Button>
            <Button variant="secondary" rightIcon={<ButtonIcon name="arrow_forward" />}>View all</Button>
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Tertiary — Text only</DemoLabel>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="tertiary">Learn more</Button>
            <Button variant="tertiary" leftIcon={<ButtonIcon name="info" />}>Details</Button>
            <Button variant="tertiary" rightIcon={<ButtonIcon name="open_in_new" />}>Open link</Button>
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Icon Buttons — Tokenized Square Sizes</DemoLabel>
          <div className="grid gap-3 sm:grid-cols-3">
            {ICON_BUTTON_SIZES.map((size) => (
              <div key={size} className="rounded-xl border border-[var(--card-border)] bg-[var(--card-from-bg)] p-4">
                <div className="mb-3 type-ui-meta font-mono text-muted-foreground">size=&quot;{size}&quot;</div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="icon" size={size} aria-label="Close">
                    <ButtonIcon name="close" buttonSize={size} emphasis="icon-only" />
                  </Button>
                  <Button variant="icon" size={size} aria-label="Share">
                    <ButtonIcon name="share" buttonSize={size} emphasis="icon-only" />
                  </Button>
                  <Button variant="icon" size={size} aria-label="Bookmark">
                    <ButtonIcon name="bookmark" buttonSize={size} emphasis="icon-only" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Sizes</DemoLabel>
          <div className="flex flex-wrap items-end gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button variant="secondary" size="sm">Small</Button>
            <Button variant="secondary" size="md">Medium</Button>
            <Button variant="secondary" size="lg">Large</Button>
          </div>
          <p className={`${NOTE} mt-2`}>Inline button icons follow <span className="font-mono">--btn-content-icon-size-*</span>; icon-only buttons follow <span className="font-mono">--btn-icon-only-icon-size-*</span>.</p>
        </div>
        <Divider />
        <div>
          <DemoLabel>On Image — Glass &amp; Overlay</DemoLabel>
          <div className="relative overflow-hidden rounded-xl h-28">
            <Image
              src="/images/portfolio/collaboration/cover.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 flex flex-wrap gap-2 p-4 h-full items-end">
              <Button variant="glass" size="sm" leftIcon={<ButtonIcon name="star" buttonSize="sm" />}>Feature</Button>
              <Button variant="overlay" size="sm" leftIcon={<ButtonIcon name="bookmark" buttonSize="sm" />}>Save</Button>
              <Button variant="icon" size="sm" aria-label="Share" className="border-[var(--btn-overlay-border)] bg-[var(--btn-overlay-bg)] text-[var(--btn-overlay-text)] backdrop-blur-sm hover:bg-[var(--btn-overlay-bg-hover)] hover:border-[var(--btn-overlay-border)]">
                <ButtonIcon name="share" buttonSize="sm" emphasis="icon-only" />
              </Button>
            </div>
          </div>
          <p className={`${NOTE} mt-2`}>Glass and overlay continue to handle text buttons. Icon-only buttons can use the same DS overlay tokens without raw color values.</p>
        </div>
        <Divider />
        <div>
          <DemoLabel>States</DemoLabel>
          <div className="space-y-3">
            <div>
              <p className={`${NOTE} mb-2`}>Loading — active state, full opacity</p>
              <div className="flex flex-wrap gap-3">
                <Button loading>Saving…</Button>
                <Button variant="secondary" loading>Loading…</Button>
                <Button variant="tertiary" loading>Processing…</Button>
                <Button variant="icon" loading aria-label="Refreshing"><ButtonIcon name="refresh" emphasis="icon-only" /></Button>
              </div>
            </div>
            <div>
              <p className={`${NOTE} mb-2`}>Disabled — inactive state, dimmed</p>
              <div className="flex flex-wrap gap-3">
                <Button disabled>Disabled</Button>
                <Button variant="secondary" disabled>Disabled</Button>
                <Button variant="tertiary" disabled>Disabled</Button>
                <Button variant="icon" disabled aria-label="Disabled settings"><ButtonIcon name="settings" emphasis="icon-only" /></Button>
              </div>
            </div>
          </div>
        </div>
        <Divider />
        <div>
          <DemoLabel>Special — Cosmic</DemoLabel>
          <div className="flex flex-wrap gap-3">
            <Button variant="cosmic">Cosmic</Button>
            <Button variant="cosmic" leftIcon={<ButtonIcon name="auto_awesome" />}>Magic</Button>
          </div>
        </div>
      </div>
    </DemoSection>
  );
}
