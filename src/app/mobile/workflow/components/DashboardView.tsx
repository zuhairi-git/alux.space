'use client';

import React, { useState } from 'react';
import {
  DeviceScreen,
  Glyph,
  PlatformButton,
  PlatformChip,
  PlatformList,
  PlatformListRow,
  PlatformSegmented,
  useDeviceParam,
} from '../../kit';
import { quickActions, workspaces, type QuickActionKey, type TabKey } from '../data';
import {
  ActivityList,
  Briefing,
  IconTile,
  QuickActionGrid,
  SectionHeader,
  StatusBadge,
  WorkspaceTile,
} from './parts';
import { QuickActionSheet } from './QuickActionSheet';

type Layout = 'bento' | 'feed' | 'focus' | 'pulse';
const LAYOUTS: readonly Layout[] = ['bento', 'feed', 'focus', 'pulse'];
const LAYOUT_OPTIONS: { value: Layout; label: string }[] = [
  { value: 'bento', label: 'Bento' },
  { value: 'feed', label: 'Feed' },
  { value: 'focus', label: 'Focus' },
  { value: 'pulse', label: 'Pulse' },
];

interface LayoutProps {
  go: (tab: TabKey) => void;
  act: (key: QuickActionKey) => void;
}

function ActionChips({ act }: Pick<LayoutProps, 'act'>) {
  return (
    <div className="d-scroll-x gap-2 py-1.5">
      {quickActions.map((action) => (
        <PlatformChip key={action.key} icon={action.icon} onPress={() => act(action.key)}>
          {action.label}
        </PlatformChip>
      ))}
    </div>
  );
}

/** Bento: an uneven grid, the busiest workspace largest. */
function BentoLayout({ go, act }: LayoutProps) {
  return (
    <>
      <Briefing onAsk={() => go('copilot')} />
      <div className="grid grid-cols-2 gap-3">
        <WorkspaceTile workspace={workspaces[0]} variant="tall" className="row-span-2" onPress={() => go('workspaces')} />
        <WorkspaceTile workspace={workspaces[1]} onPress={() => go('workspaces')} />
        <WorkspaceTile workspace={workspaces[2]} onPress={() => go('workspaces')} />
      </div>
      <ActionChips act={act} />
      <SectionHeader title="Team activity" action="See all" onAction={() => go('notifications')} />
      <ActivityList onOpen={go} />
    </>
  );
}

/** Feed: one column, read top to bottom. */
function FeedLayout({ go, act }: LayoutProps) {
  return (
    <>
      <Briefing long onAsk={() => go('copilot')} />
      <SectionHeader title="Workspace activity" action="See all" onAction={() => go('workspaces')} />
      <div className="d-scroll-x gap-3">
        {workspaces.slice(0, 4).map((workspace) => (
          <WorkspaceTile key={workspace.id} workspace={workspace} variant="tall" className="w-40 flex-none" onPress={() => go('workspaces')} />
        ))}
      </div>
      <SectionHeader title="Team activity" />
      <ActivityList onOpen={go} />
      <SectionHeader title="Quick actions" />
      <QuickActionGrid onAction={act} />
    </>
  );
}

/** Focus: one card at a time. */
function FocusLayout({ go, act }: LayoutProps) {
  const [index, setIndex] = useState(0);
  const cards = [
    {
      name: 'Briefing',
      body: (
        <div className="flex h-full flex-col justify-between gap-4">
          <Briefing long onAsk={() => go('copilot')} />
          <PlatformButton size="lg" block icon="auto_awesome" onPress={() => go('copilot')}>
            Ask Copilot
          </PlatformButton>
        </div>
      ),
    },
    {
      name: 'Workspaces',
      body: (
        <div className="flex flex-col gap-3">
          <SectionHeader title="Workspaces" action="View all" onAction={() => go('workspaces')} />
          <PlatformList>
            {workspaces.map((workspace) => (
              <PlatformListRow
                key={workspace.id}
                leading={<IconTile icon={workspace.icon} size={36} />}
                title={workspace.name}
                subtitle={`${workspace.members} members · ${workspace.docs} docs`}
                trailing={<StatusBadge status={workspace.status} />}
                chevron={false}
                onPress={() => go('workspaces')}
              />
            ))}
          </PlatformList>
        </div>
      ),
    },
    {
      name: 'Team activity',
      body: (
        <div className="flex flex-col gap-3">
          <SectionHeader title="Team activity" action="Alerts" onAction={() => go('notifications')} />
          <ActivityList onOpen={go} />
        </div>
      ),
    },
    {
      name: 'Quick actions',
      body: (
        <div className="flex flex-col gap-3">
          <SectionHeader title="Quick actions" />
          <QuickActionGrid onAction={act} />
        </div>
      ),
    },
  ];
  const last = cards.length - 1;

  return (
    <div
      className="flex flex-col gap-3"
      // What is left of the screen once the header, the picker and the tab bar are taken out.
      style={{ blockSize: 'max(320px, calc(100cqh - var(--d-header-h) - var(--d-tabbar-h) - 96px))' }}
    >
      <div
        className="min-h-0 flex-1 overflow-y-auto"
        style={{ scrollbarWidth: 'none' }}
        role="group"
        aria-roledescription="card"
        aria-label={`${cards[index].name}, ${index + 1} of ${cards.length}`}
      >
        {cards[index].body}
      </div>
      <div className="flex items-center justify-center gap-4">
        <PlatformButton variant="gray" label="Previous card" disabled={index === 0} onPress={() => setIndex(index - 1)}>
          <Glyph name="chevron_left" size={16} />
        </PlatformButton>
        <span className="dt-footnote dt-num d-fg2" aria-live="polite">
          {index + 1} of {cards.length}
        </span>
        <PlatformButton variant="gray" label="Next card" disabled={index === last} onPress={() => setIndex(index + 1)}>
          <Glyph name="chevron_right" size={16} />
        </PlatformButton>
      </div>
    </div>
  );
}

const pulseStats = [
  { label: 'Active', value: '12', icon: 'workspaces' },
  { label: 'Docs', value: '48', icon: 'description' },
  { label: 'AI queries', value: '183', icon: 'auto_awesome' },
];

/** Pulse: the Copilot in the middle, the numbers around it. */
function PulseLayout({ go, act }: LayoutProps) {
  return (
    <>
      <button
        type="button"
        onClick={() => go('copilot')}
        className="mx-auto flex h-28 w-28 flex-col items-center justify-center gap-1 rounded-full"
        style={{ background: 'var(--d-accent-fill)', color: 'var(--d-on-accent)', boxShadow: '0 0 0 12px var(--d-accent-tint)' }}
      >
        <Glyph name="auto_awesome" size={28} />
        <span className="dt-caption dt-strong">Ask AI</span>
      </button>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {pulseStats.map((stat) => (
          <button key={stat.label} type="button" onClick={() => act('analytics')} className="d-card flex flex-col items-center gap-1 p-3">
            <span className="d-accent inline-flex">
              <Glyph name={stat.icon} size={20} />
            </span>
            <span className="dt-title dt-num">{stat.value}</span>
            <span className="dt-caption d-fg2">{stat.label}</span>
          </button>
        ))}
      </div>
      <SectionHeader title="Workspaces" action="See all" onAction={() => go('workspaces')} />
      <div className="d-scroll-x gap-3">
        {workspaces.slice(0, 4).map((workspace) => (
          <WorkspaceTile key={workspace.id} workspace={workspace} className="w-36 flex-none" onPress={() => go('workspaces')} />
        ))}
      </div>
      <ActionChips act={act} />
      <SectionHeader title="Recent activity" action="All" onAction={() => go('notifications')} />
      <ActivityList limit={3} onOpen={go} />
    </>
  );
}

export function DashboardView({ go }: { go: (tab: TabKey) => void }) {
  // The layout is part of the address, so it survives a switch of platform.
  const [layout, setLayout] = useDeviceParam<Layout>('view', LAYOUTS, 'bento');
  const [action, setAction] = useState<QuickActionKey | null>(null);
  const props: LayoutProps = { go, act: setAction };

  return (
    <DeviceScreen>
      <div className="d-rise flex flex-col gap-4">
        <PlatformSegmented options={LAYOUT_OPTIONS} value={layout} onChange={setLayout} label="Home layout" />
        {layout === 'bento' && <BentoLayout {...props} />}
        {layout === 'feed' && <FeedLayout {...props} />}
        {layout === 'focus' && <FocusLayout {...props} />}
        {layout === 'pulse' && <PulseLayout {...props} />}
      </div>
      <QuickActionSheet action={action} onClose={() => setAction(null)} />
    </DeviceScreen>
  );
}
