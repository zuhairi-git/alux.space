'use client';

import React from 'react';
import { Heading, Icon } from '@/design-system';
import type { Rule } from './data';
import { Switch } from './controls';
import { matchesQuery, useStagedLoading } from './hooks';
import { EmptyState, PageHeader, ResultCount, SkeletonRows, StatusPill, cx } from './parts';
import { plural, usePortal } from './store';

function RuleCard({ rule, onToggle }: { rule: Rule; onToggle: () => void }) {
  const noteId = `${rule.id}-note`;
  return (
    <li
      className={cx(
        'surface-panel flex flex-col gap-4 rounded-2xl p-4 transition-colors duration-200 sm:flex-row sm:items-start sm:p-5',
        !rule.enabled && 'bg-[var(--surface-2)]!'
      )}
    >
      <span
        className={cx(
          'hidden size-10 shrink-0 items-center justify-center rounded-xl sm:inline-flex',
          rule.enabled ? 'bg-[var(--lanes-tint)] text-[var(--primary)]' : 'bg-[var(--lanes-hover)] text-[var(--muted-foreground)]'
        )}
      >
        <Icon name="bolt" size="sm" variant={rule.enabled ? 'filled' : 'outline'} />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Heading level={2} size="ui-heading">
            {rule.name}
          </Heading>
          {rule.enabled ? (
            <StatusPill tone="success" icon="play_arrow">
              Running
            </StatusPill>
          ) : (
            <StatusPill tone="neutral" icon="pause">
              Paused
            </StatusPill>
          )}
          {rule.locked && (
            <StatusPill tone="info" icon="lock">
              Locked
            </StatusPill>
          )}
        </div>

        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 type-ui-body">
          <dt className="type-ui-label text-[var(--muted-foreground)]">When</dt>
          <dd className="text-[var(--foreground)]">{rule.trigger}</dd>
          <dt className="type-ui-label text-[var(--muted-foreground)]">Then</dt>
          <dd className="text-[var(--foreground)]">{rule.action}</dd>
        </dl>

        <p className="type-ui-meta text-[var(--muted-foreground)]">
          {plural(rule.runs7d, 'run')} in the last 7 days · Last run: {rule.lastRun}
        </p>
        {rule.locked && (
          <p id={noteId} className="flex items-start gap-1.5 type-ui-meta text-[var(--muted-foreground)]">
            <Icon name="lock" size="xs" className="mt-px" />
            <span>{rule.locked}</span>
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3 sm:border-t-0 sm:pt-0">
        <span aria-hidden="true" className="type-ui-label text-[var(--muted-foreground)] sm:hidden">
          {rule.locked ? 'Always on' : 'Run this rule'}
        </span>
        <Switch
          checked={rule.enabled}
          onChange={onToggle}
          label={rule.name}
          describedBy={rule.locked ? noteId : undefined}
          disabled={Boolean(rule.locked)}
        />
      </div>
    </li>
  );
}

export function AutomationsTab() {
  const { rules, route, navigate, toggleRule, searchPending } = usePortal();
  const loading = useStagedLoading('automations');
  const visible = rules.filter((rule) => matchesQuery(route.query, [rule.name, rule.trigger, rule.action]));
  const running = rules.filter((rule) => rule.enabled).length;

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <PageHeader
        title="Automations"
        description={`Rules that run on their own: a trigger, then an action. ${running} of ${rules.length} are running.`}
      />

      <ResultCount shown={visible.length} total={rules.length} noun="rules" />

      {loading || searchPending ? (
        <div className="surface-panel rounded-2xl">
          <SkeletonRows rows={3} label="Loading rules" />
        </div>
      ) : visible.length === 0 ? (
        <div className="surface-panel rounded-2xl">
          <EmptyState
            title="No rules match"
            body={`Nothing matches “${route.query}”. Try part of a rule’s name, trigger or action.`}
            actionLabel="Clear search"
            onAction={() => navigate({ query: '' }, 'replace')}
          />
        </div>
      ) : (
        <ul className="flex flex-col gap-3 sm:gap-4">
          {visible.map((rule) => (
            <RuleCard key={rule.id} rule={rule} onToggle={() => toggleRule(rule.id)} />
          ))}
        </ul>
      )}
    </div>
  );
}
