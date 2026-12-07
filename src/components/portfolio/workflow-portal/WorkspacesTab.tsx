'use client';

import React, { useMemo, useState } from 'react';
import { Button, Icon } from '@/design-system';
import { HEALTH_ORDER, type Health, type Workspace } from './data';
import { Segmented } from './controls';
import { BulkBar, DataTable, SortSelect, type Column } from './DataTable';
import { matchesQuery, sortRows, useSelection, useSort, useStagedLoading } from './hooks';
import { EmptyState, HealthPill, Meter, PageHeader, ResultCount } from './parts';
import { plural, usePortal } from './store';

type HealthFilter = 'all' | Health;

const ACCESSORS: Record<string, (ws: Workspace) => string | number> = {
  name: (ws) => ws.name,
  lead: (ws) => ws.lead,
  health: (ws) => HEALTH_ORDER.indexOf(ws.health),
  velocity: (ws) => ws.velocity,
  reviews: (ws) => ws.openReviews,
  members: (ws) => ws.members,
};

const SORT_OPTIONS = [
  { key: 'name', label: 'Name' },
  { key: 'health', label: 'Health' },
  { key: 'velocity', label: 'Velocity' },
  { key: 'reviews', label: 'Open reviews' },
];

function SignOff({ workspace, onSignOff, block = false }: { workspace: Workspace; onSignOff: () => void; block?: boolean }) {
  if (workspace.openReviews === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 type-ui-label font-normal text-[var(--muted-foreground)]">
        <Icon name="check" size="xs" />
        <span>Up to date</span>
      </span>
    );
  }
  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      aria-label={`Sign off ${plural(workspace.openReviews, 'review')} in ${workspace.name}`}
      onClick={onSignOff}
      className={block ? 'w-full' : ''}
    >
      <span>Sign off</span>
      <span className="type-ui-data">{workspace.openReviews}</span>
    </Button>
  );
}

export function WorkspacesTab() {
  const { workspaces, route, navigate, openDetail, signOff, searchPending } = usePortal();
  const loading = useStagedLoading('workspaces');
  const [health, setHealth] = useState<HealthFilter>('all');
  const { sort, setSort, toggleSort } = useSort({ key: 'name', dir: 'asc' });

  const rows = useMemo(
    () =>
      sortRows(
        workspaces.filter(
          (ws) => (health === 'all' || ws.health === health) && matchesQuery(route.query, [ws.name, ws.lead, ws.health])
        ),
        sort,
        ACCESSORS
      ),
    [workspaces, health, route.query, sort]
  );
  const selection = useSelection(rows.map((ws) => ws.id));
  const selectedReviews = rows.filter((ws) => selection.has(ws.id)).reduce((sum, ws) => sum + ws.openReviews, 0);

  const columns: Column<Workspace>[] = [
    { key: 'lead', header: 'Lead', sortable: true, className: 'hidden @[47.5rem]:table-cell', cell: (ws) => ws.lead },
    { key: 'health', header: 'Health', sortable: true, cell: (ws) => <HealthPill health={ws.health} /> },
    {
      key: 'velocity',
      header: 'Velocity',
      sortable: true,
      cell: (ws) => <Meter value={ws.velocity} label={`${ws.name} velocity`} className="w-28" />,
    },
    {
      key: 'members',
      header: 'Members',
      sortable: true,
      numeric: true,
      className: 'hidden @[56rem]:table-cell',
      cell: (ws) => <span className="type-ui-data">{ws.members}</span>,
    },
    {
      key: 'reviews',
      header: 'Reviews',
      sortable: true,
      cell: (ws) => <SignOff workspace={ws} onSignOff={() => signOff([ws.id])} />,
    },
  ];

  const filterOptions = [
    { value: 'all' as const, label: 'All', meta: workspaces.length },
    ...HEALTH_ORDER.map((value) => ({ value, label: value, meta: workspaces.filter((ws) => ws.health === value).length })),
  ];

  const clearFilters = () => {
    setHealth('all');
    navigate({ query: '' }, 'replace');
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <PageHeader title="Workspaces" description="Sprint health, velocity and pending reviews for every workspace." />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <Segmented label="Filter by health" value={health} onChange={setHealth} options={filterOptions} />
        <ResultCount shown={rows.length} total={workspaces.length} noun="workspaces" />
        <SortSelect options={SORT_OPTIONS} sort={sort} onChange={setSort} />
      </div>

      <BulkBar count={selection.count} noun={selection.count === 1 ? 'workspace' : 'workspaces'} onClear={selection.clear}>
        <Button
          type="button"
          variant="primary"
          size="sm"
          leftIcon={<Icon name="check" size="sm" />}
          onClick={() => {
            signOff(selection.ids);
            selection.clear();
          }}
        >
          <span>Sign off reviews</span>
          <span className="type-ui-data">{selectedReviews}</span>
        </Button>
      </BulkBar>

      <DataTable
        caption="Workspaces"
        nameHeader="Workspace"
        nameSortKey="name"
        columns={columns}
        rows={rows}
        getId={(ws) => ws.id}
        getName={(ws) => ws.name}
        leading={(ws) => (
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--lanes-tint)] text-[var(--primary)]">
            <Icon name={ws.icon} size="sm" />
          </span>
        )}
        secondary={(ws) => `${plural(ws.docs, 'document')}`}
        sort={sort}
        onSort={toggleSort}
        selection={selection}
        onOpen={(ws) => openDetail(ws.id)}
        loading={loading || searchPending}
        card={(ws) => (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <HealthPill health={ws.health} />
              <span className="type-ui-meta text-[var(--muted-foreground)]">
                {ws.lead} · {plural(ws.members, 'member')}
              </span>
            </div>
            <Meter value={ws.velocity} label={`${ws.name} velocity`} />
            <SignOff workspace={ws} onSignOff={() => signOff([ws.id])} block />
          </div>
        )}
        empty={
          <EmptyState
            title="No workspaces match"
            body={
              route.query
                ? `Nothing matches “${route.query}”${health === 'all' ? '' : ` with the health “${health}”`}.`
                : `No workspace is “${health}” right now.`
            }
            actionLabel="Clear filters"
            onAction={clearFilters}
          />
        }
      />
    </div>
  );
}
