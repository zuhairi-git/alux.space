'use client';

import React from 'react';
import { Glyph, PlatformButton, PlatformList, PlatformListRow, Spark } from '../../kit';
import { quickActions, teamActivity, type QuickActionKey, type TabKey, type Workspace, type WorkspaceStatus } from '../data';

// Pieces the Lanes screens share. Each is written once, against the kit.

export function IconTile({ icon, size = 40 }: { icon: string; size?: number }) {
  return (
    <span className="d-tint d-tile inline-flex flex-none items-center justify-center" style={{ inlineSize: size, blockSize: size }}>
      <Glyph name={icon} size={Math.round(size / 2)} />
    </span>
  );
}

export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  return (
    <span className={`d-avatar ${size >= 64 ? 'dt-metric' : 'dt-footnote'}`} style={{ inlineSize: size, blockSize: size }} aria-hidden="true">
      {name
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)}
    </span>
  );
}

const statusTone: Record<WorkspaceStatus, string> = { Active: 'd-good', Review: 'd-warn', Paused: 'd-fg2' };

export function StatusBadge({ status }: { status: WorkspaceStatus }) {
  return <span className={`d-badge dt-caption ${statusTone[status]}`}>{status}</span>;
}

/** The tone of a trend line: healthy, middling or falling behind. */
export const activityTone = (activity: number) => (activity > 70 ? 'd-good' : activity > 50 ? 'd-accent' : 'd-bad');

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="dt-headline">{title}</h2>
      {action && (
        <PlatformButton variant="plain" onPress={onAction}>
          {action}
        </PlatformButton>
      )}
    </div>
  );
}

/** The Copilot's summary of the day. */
export function Briefing({ long = false, onAsk }: { long?: boolean; onAsk: () => void }) {
  return (
    <article className="d-card flex flex-col items-start gap-2 p-4">
      <div className="flex w-full items-center gap-2">
        <span className="d-accent inline-flex">
          <Glyph name="auto_awesome" size={18} />
        </span>
        <h2 className="dt-footnote dt-strong d-accent">AI briefing</h2>
        <span className="dt-caption d-fg2 ms-auto">Just now</span>
      </div>
      <p className={long ? 'dt-body' : 'dt-callout'}>
        Your team had a <span className="dt-strong d-accent">productive sprint</span> — 14 docs updated, 3 design reviews
        completed. {long && 'Sara’s design system update needs your review. '}
        <span className="dt-strong">2 pending approvals</span> await.
      </p>
      <PlatformButton variant="plain" icon="arrow_forward" iconEnd onPress={onAsk}>
        Ask follow-up
      </PlatformButton>
    </article>
  );
}

/** A workspace as a tile: tall with its figures, or compact with a trend line. */
export function WorkspaceTile({
  workspace,
  variant = 'compact',
  onPress,
  className = '',
}: {
  workspace: Workspace;
  variant?: 'tall' | 'compact';
  onPress: () => void;
  className?: string;
}) {
  const tone = activityTone(workspace.activity);
  if (variant === 'tall') {
    return (
      <button type="button" onClick={onPress} className={`d-card flex flex-col items-start gap-3 p-4 text-start ${className}`}>
        <IconTile icon={workspace.icon} />
        <span className="min-w-0 max-w-full">
          <span className="dt-headline block truncate">{workspace.short}</span>
          <span className="dt-footnote d-fg2 block">
            {workspace.members} members · {workspace.docs} docs
          </span>
        </span>
        <Spark data={workspace.data} width={120} height={36} className={`${tone} mt-auto`} />
        <span className="flex w-full items-center justify-between gap-2">
          <span className="dt-title dt-num">{workspace.activity}%</span>
          <StatusBadge status={workspace.status} />
        </span>
      </button>
    );
  }
  return (
    <button type="button" onClick={onPress} className={`d-card flex flex-col items-start gap-2 p-3 text-start ${className}`}>
      <span className="flex w-full items-center gap-2">
        <IconTile icon={workspace.icon} size={32} />
        <span className="min-w-0">
          <span className="dt-callout dt-strong block truncate">{workspace.short}</span>
          <span className="dt-caption d-fg2 block">{workspace.members} members</span>
        </span>
      </span>
      <Spark data={workspace.data} width={112} height={24} className={tone} />
    </button>
  );
}

export function ActivityList({ limit, onOpen }: { limit?: number; onOpen: (tab: TabKey) => void }) {
  return (
    <PlatformList>
      {teamActivity.slice(0, limit).map((item) => (
        <PlatformListRow
          key={item.user}
          leading={<Avatar name={item.user} />}
          title={
            <>
              <span className="dt-strong">{item.user}</span> {item.action}
            </>
          }
          trailing={<span className="dt-footnote dt-num">{item.time}</span>}
          chevron={false}
          onPress={() => onOpen('workspaces')}
        />
      ))}
    </PlatformList>
  );
}

/** The four quick actions as a two-by-two grid of tiles. */
export function QuickActionGrid({ onAction }: { onAction: (key: QuickActionKey) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {quickActions.map((action) => (
        <button key={action.key} type="button" onClick={() => onAction(action.key)} className="d-card flex flex-col items-start gap-2 p-4 text-start">
          <IconTile icon={action.icon} size={36} />
          <span>
            <span className="dt-headline block">{action.label}</span>
            <span className="dt-footnote d-fg2 block">{action.desc}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
