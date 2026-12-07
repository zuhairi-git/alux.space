'use client';

import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { Button, Icon } from '@/design-system';
import { CURRENT_USER, PERIODS, PERIOD_FIGURES, type Period, type Workspace } from './data';
import { Segmented } from './controls';
import { matchesQuery, usePrefersReducedMotion, useStagedLoading } from './hooks';
import { useViewLink } from './Navigation';
import { EmptyState, HealthPill, Meter, PageHeader, Panel, SkeletonRows, SkeletonTiles } from './parts';
import { plural, usePortal } from './store';

/** A figure that counts from its previous value to the new one when it changes. */
function AnimatedNumber({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef(value);
  const reduced = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const from = previous.current;
    previous.current = value;
    const node = ref.current?.firstChild;
    if (from === value || reduced || !node) return;
    node.nodeValue = from.toFixed(decimals);
    const controls = animate(from, value, {
      duration: 0.5,
      ease: 'easeOut',
      onUpdate: (current) => {
        node.nodeValue = current.toFixed(decimals);
      },
    });
    return () => {
      controls.stop();
      node.nodeValue = value.toFixed(decimals);
    };
  }, [value, decimals, reduced]);

  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

type Trend = 'up' | 'flat' | 'attention' | 'clear';
const TREND: Record<Trend, { icon: string; color: string }> = {
  up: { icon: 'trending_up', color: 'text-[var(--color-success)]' },
  flat: { icon: 'horizontal_rule', color: 'text-[var(--muted-foreground)]' },
  attention: { icon: 'schedule', color: 'text-[var(--color-warning)]' },
  clear: { icon: 'check_circle', color: 'text-[var(--color-success)]' },
};

function KpiTile({
  label,
  icon,
  children,
  note,
  trend,
}: {
  label: string;
  icon: string;
  children: React.ReactNode;
  note: string;
  trend: Trend;
}) {
  return (
    <li className="surface-panel flex min-w-0 flex-col gap-2 rounded-2xl p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="type-ui-label text-[var(--muted-foreground)]">{label}</h3>
        <Icon name={icon} size="sm" className="mt-0.5 text-[var(--primary)]" />
      </div>
      <p className="type-ui-metric text-[var(--foreground)]">{children}</p>
      <p className="flex items-start gap-1.5 type-ui-meta text-[var(--muted-foreground)]">
        <Icon name={TREND[trend].icon} size="xs" className={`mt-px ${TREND[trend].color}`} />
        <span>{note}</span>
      </p>
    </li>
  );
}

function WorkspaceRow({ workspace, onOpen }: { workspace: Workspace; onOpen: () => void }) {
  return (
    <li className="border-t border-[var(--border-subtle)] first:border-t-0">
      <Button
        type="button"
        variant="tertiary"
        aria-haspopup="dialog"
        onClick={onOpen}
        className="h-auto! w-full justify-start! gap-3! rounded-none! px-4! py-3 text-left text-[var(--foreground)]! sm:px-5! rtl:text-right"
      >
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--lanes-tint)] text-[var(--primary)]">
          <Icon name={workspace.icon} size="sm" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="min-w-0 truncate type-ui-body font-semibold">{workspace.name}</span>
            <HealthPill health={workspace.health} />
          </span>
          <span className="type-ui-meta text-[var(--muted-foreground)]">
            {workspace.lead} · {plural(workspace.members, 'member')} · {plural(workspace.openReviews, 'open review')}
          </span>
          <Meter value={workspace.velocity} label={`${workspace.name} velocity`} className="max-w-xs" />
        </span>
        <Icon name="chevron_right" size="sm" className="rtl-mirror text-[var(--muted-foreground)]" />
      </Button>
    </li>
  );
}

export function OverviewTab() {
  const { workspaces, route, navigate, openDetail, signOff, copilot, contextWorkspace, searchPending } = usePortal();
  const viewLink = useViewLink();
  const loading = useStagedLoading('overview');
  const [period, setPeriod] = useState<Period>('30d');
  const figures = PERIOD_FIGURES[period];
  const periodName = PERIODS.find((item) => item.value === period)?.name ?? '';

  const visible = useMemo(
    () => workspaces.filter((ws) => matchesQuery(route.query, [ws.name, ws.lead, ws.health])),
    [workspaces, route.query]
  );
  const waiting = workspaces.filter((ws) => ws.openReviews > 0);
  const openReviews = waiting.reduce((sum, ws) => sum + ws.openReviews, 0);
  const atRisk = workspaces.filter((ws) => ws.health === 'At risk').length;
  const firstName = CURRENT_USER.name.split(' ')[0];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Overview"
        description={`Good morning, ${firstName}. ${plural(openReviews, 'review')} waiting for sign-off, ${plural(atRisk, 'workspace')} at risk.`}
      >
        <Segmented
          label="Reporting period"
          value={period}
          onChange={setPeriod}
          options={PERIODS.map((item) => ({ value: item.value, label: item.label }))}
        />
      </PageHeader>

      {loading ? (
        <>
          <p role="status" className="sr-only">
            Loading overview
          </p>
          <SkeletonTiles />
        </>
      ) : (
        <section aria-labelledby="lanes-kpi-title">
          <h2 id="lanes-kpi-title" className="sr-only">
            Key figures, {periodName}
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            <KpiTile label="Active workspaces" icon="workspaces" note="1 new this quarter" trend="up">
              <AnimatedNumber value={workspaces.length} />
            </KpiTile>
            <KpiTile label="Copilot adoption" icon="auto_awesome" note={`Up ${figures.adoptionDelta} points on the prior period`} trend="up">
              <AnimatedNumber value={figures.adoption} />%
            </KpiTile>
            <KpiTile
              label="Pending sign-offs"
              icon="task_alt"
              note={openReviews === 0 ? 'All clear' : `Across ${plural(waiting.length, 'workspace')}`}
              trend={openReviews === 0 ? 'clear' : 'attention'}
            >
              <AnimatedNumber value={openReviews} />
            </KpiTile>
            <KpiTile
              label="Citation accuracy"
              icon="verified"
              note={`${figures.answers.toLocaleString('en')} answers, none ungrounded`}
              trend="flat"
            >
              <AnimatedNumber value={figures.accuracy} decimals={1} />%
            </KpiTile>
          </ul>
        </section>
      )}

      <div className="grid grid-cols-1 items-start gap-4 sm:gap-6 xl:grid-cols-12">
        <Panel
          title="Workspace health"
          description="Velocity this sprint"
          className="xl:col-span-7"
          flush
          action={
            <a
              {...viewLink('workspaces')}
              className="-mx-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg px-2 type-ui-label text-[var(--primary)] underline-offset-4 hover:underline sm:min-h-9"
            >
              <span>View all workspaces</span>
              <Icon name="arrow_forward" size="xs" className="rtl-mirror" />
            </a>
          }
        >
          {loading || searchPending ? (
            <SkeletonRows rows={4} label="Loading workspaces" />
          ) : visible.length === 0 ? (
            <EmptyState
              title="No workspaces match"
              body={`Nothing matches “${route.query}”. Try a workspace name, a lead or a status.`}
              actionLabel="Clear search"
              onAction={() => navigate({ query: '' }, 'replace')}
            />
          ) : (
            <ul>
              {visible.map((workspace) => (
                <WorkspaceRow key={workspace.id} workspace={workspace} onOpen={() => openDetail(workspace.id)} />
              ))}
            </ul>
          )}
        </Panel>

        <div className="flex flex-col gap-4 sm:gap-6 xl:col-span-5">
          <Panel title="Waiting for sign-off" description={openReviews === 0 ? undefined : `${plural(openReviews, 'review')} in ${plural(waiting.length, 'workspace')}`} flush>
            {loading ? (
              <SkeletonRows rows={2} label="Loading reviews" />
            ) : waiting.length === 0 ? (
              <EmptyState icon="check_circle" title="All clear" body="Every review has been signed off. New ones appear here as they arrive." />
            ) : (
              <ul>
                {waiting.map((workspace) => (
                  <li
                    key={workspace.id}
                    className="flex items-center gap-3 border-t border-[var(--border-subtle)] px-4 py-2.5 first:border-t-0 sm:px-5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate type-ui-body font-medium text-[var(--foreground)]">{workspace.name}</p>
                      <p className="type-ui-meta text-[var(--muted-foreground)]">
                        {plural(workspace.openReviews, 'review')} · {workspace.lead}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      aria-label={`Sign off ${plural(workspace.openReviews, 'review')} in ${workspace.name}`}
                      onClick={() => signOff([workspace.id])}
                      leftIcon={<Icon name="check" size="sm" />}
                    >
                      Sign off
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="Copilot briefing" description={`Selected workspace: ${contextWorkspace.name}`}>
            <p className="type-ui-body text-[var(--foreground)]">{contextWorkspace.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => copilot.ask(`Give me a status summary for ${contextWorkspace.name}`)}
                leftIcon={<Icon name="auto_awesome" size="sm" />}
              >
                Ask Copilot
              </Button>
              <Button type="button" variant="tertiary" size="sm" aria-haspopup="dialog" onClick={() => openDetail(contextWorkspace.id)}>
                Open workspace
              </Button>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
