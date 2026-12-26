import React from 'react';
import Badge from '@/components/ui/Badge';
import Divider from '@/components/ui/Divider';
import Image from 'next/image';
import Icon from '@/components/ui/Icon';
import { DemoLabel, PartHeading } from '../../shared/DemoLabel';
import DemoSection from '../../shared/DemoSection';
import StateBadges from './StateBadges';

const STATUS = 'px-3! py-1.5! font-semibold! uppercase tracking-widest';

export default function BadgesSection() {
  return (
    <>
      <DemoSection code={`import { Badge } from '@/design-system';

// Semantic state
<Badge variant="default">Default</Badge>
<Badge variant="success" dot>Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Critical</Badge>
<Badge variant="info">New</Badge>
<Badge variant="outline">v2.0.1</Badge>

// Visual context
<Badge variant="gradient">Category</Badge>
<Badge variant="glass">On Image</Badge>
<Badge variant="overlay">Attribution</Badge>
<Badge variant="accent">Case Study</Badge>`}>
        <div className="space-y-6">
          <div>
            <DemoLabel>Semantic State</DemoLabel>
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </div>
          <Divider />
          <div>
            <DemoLabel>Visual Context (on images / overlays)</DemoLabel>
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
                <Badge variant="gradient">Category</Badge>
                <Badge variant="glass">On Image</Badge>
                <Badge variant="overlay">Attribution</Badge>
                <Badge variant="accent">Case Study</Badge>
              </div>
            </div>
          </div>
          <Divider />
          <div>
            <DemoLabel>With Status Dot</DemoLabel>
            <div className="flex flex-wrap gap-2">
              <Badge variant="success" dot>Active</Badge>
              <Badge variant="error" dot>Critical</Badge>
              <Badge variant="warning" dot>Pending</Badge>
              <Badge variant="info" dot>New</Badge>
            </div>
          </div>
          <Divider />
          <div>
            <DemoLabel>Sizes</DemoLabel>
            <div className="flex flex-wrap items-center gap-2">
              <Badge size="sm">Small</Badge>
              <Badge size="md">Medium</Badge>
            </div>
          </div>
        </div>
      </DemoSection>

      <div className="mt-8">
        <PartHeading title="State Colors">
          Theme-resolved status feedback tokens: <strong>filled</strong> (coloured bg), <strong>outline</strong> (theme
          bg, coloured border) and filled <strong>with a dot</strong>. Error is wired to{' '}
          <code className="font-mono">--palette-error-40</code>.
        </PartHeading>
        <StateBadges />
      </div>

      <div className="mt-8">
        <PartHeading title="Project Status">
          Used on portfolio cards to signal work completion. <strong>Accomplished</strong> adds a verified checkmark
          icon; <strong>In Progress</strong> uses a pulsing dot; <strong>Coming Soon</strong> uses the info variant. All
          colours resolve through <code className="font-mono">--color-success/warning/info-*</code> tokens.
        </PartHeading>
        <div className="flex flex-wrap gap-3 p-5 rounded-xl border border-[var(--card-border)] bg-[var(--card-from-bg)]">
          <Badge variant="success" className={STATUS}>
            <Icon name="verified" size="xs" />
            Accomplished
          </Badge>
          <Badge variant="warning" dot animateDot className={STATUS}>
            In Progress
          </Badge>
          <Badge variant="info" className={STATUS}>
            <Icon name="schedule" size="xs" />
            Coming Soon
          </Badge>
        </div>
      </div>
    </>
  );
}
