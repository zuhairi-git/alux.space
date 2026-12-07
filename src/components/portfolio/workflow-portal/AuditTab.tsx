'use client';

import React, { useMemo, useState } from 'react';
import { Button, Icon } from '@/design-system';
import { AUDIT_LOG, type AuditEntry, type Guardrail } from './data';
import { Segmented } from './controls';
import { BulkBar, DataTable, SortSelect, type Column } from './DataTable';
import { matchesQuery, sortRows, useSelection, useSort, useStagedLoading } from './hooks';
import { EmptyState, GuardrailPill, PageHeader, ResultCount } from './parts';
import { usePortal } from './store';

type GuardrailFilter = 'all' | Guardrail;

const ACCESSORS: Record<string, (entry: AuditEntry) => string | number> = {
  time: (entry) => entry.time,
  confidence: (entry) => entry.confidence,
  sources: (entry) => entry.sources.length,
  latency: (entry) => entry.latencyMs,
  guardrail: (entry) => entry.guardrail,
};

const SORT_OPTIONS = [
  { key: 'time', label: 'Time' },
  { key: 'confidence', label: 'Confidence' },
  { key: 'latency', label: 'Latency' },
];

export function ReviewedMark({ reviewed }: { reviewed: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 type-ui-label font-normal text-[var(--muted-foreground)]">
      <Icon name={reviewed ? 'check_circle' : 'horizontal_rule'} size="xs" className={reviewed ? 'text-[var(--color-success)]' : ''} />
      <span>{reviewed ? 'Reviewed' : 'Not reviewed'}</span>
    </span>
  );
}

export function AuditTab() {
  const { route, navigate, openDetail, reviewedLogs, markReviewed, searchPending } = usePortal();
  const loading = useStagedLoading('copilot-logs');
  const [guardrail, setGuardrail] = useState<GuardrailFilter>('all');
  const { sort, setSort, toggleSort } = useSort({ key: 'time', dir: 'desc' });

  const rows = useMemo(
    () =>
      sortRows(
        AUDIT_LOG.filter(
          (entry) =>
            (guardrail === 'all' || entry.guardrail === guardrail) &&
            matchesQuery(route.query, [entry.prompt, entry.actor, entry.workspace, entry.guardrail, entry.id])
        ),
        sort,
        ACCESSORS
      ),
    [guardrail, route.query, sort]
  );
  const selection = useSelection(rows.map((entry) => entry.id));

  const columns: Column<AuditEntry>[] = [
    { key: 'time', header: 'Time', sortable: true, cell: (entry) => <span className="type-ui-data">{entry.time}</span> },
    { key: 'guardrail', header: 'Guardrail', sortable: true, cell: (entry) => <GuardrailPill guardrail={entry.guardrail} /> },
    {
      key: 'confidence',
      header: 'Confidence',
      sortable: true,
      numeric: true,
      cell: (entry) => <span className="type-ui-data">{entry.confidence}%</span>,
    },
    {
      key: 'sources',
      header: 'Sources',
      sortable: true,
      numeric: true,
      className: 'hidden @[60rem]:table-cell',
      cell: (entry) => <span className="type-ui-data">{entry.sources.length}</span>,
    },
    {
      key: 'latency',
      header: 'Latency',
      sortable: true,
      numeric: true,
      className: 'hidden @[60rem]:table-cell',
      cell: (entry) => <span className="type-ui-data">{entry.latencyMs} ms</span>,
    },
    { key: 'reviewed', header: 'Review', className: 'hidden @[50rem]:table-cell', cell: (entry) => <ReviewedMark reviewed={reviewedLogs.has(entry.id)} /> },
  ];

  const filterOptions = [
    { value: 'all' as const, label: 'All', meta: AUDIT_LOG.length },
    ...(['Verified', 'Staged gate'] as const).map((value) => ({
      value,
      label: value,
      meta: AUDIT_LOG.filter((entry) => entry.guardrail === value).length,
    })),
  ];

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <PageHeader
        title="Copilot audit log"
        description="Every Copilot answer today, with who asked, the sources cited, the confidence and the guardrail outcome."
      />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <Segmented label="Filter by guardrail" value={guardrail} onChange={setGuardrail} options={filterOptions} />
        <ResultCount shown={rows.length} total={AUDIT_LOG.length} noun="entries" />
        <SortSelect options={SORT_OPTIONS} sort={sort} onChange={setSort} />
      </div>

      <BulkBar count={selection.count} noun={selection.count === 1 ? 'entry' : 'entries'} onClear={selection.clear}>
        <Button
          type="button"
          variant="primary"
          size="sm"
          leftIcon={<Icon name="check" size="sm" />}
          onClick={() => {
            markReviewed(selection.ids);
            selection.clear();
          }}
        >
          Mark as reviewed
        </Button>
      </BulkBar>

      <DataTable
        caption="Copilot audit log"
        nameHeader="Prompt"
        longName="w-64 @[46rem]:w-72 @[56rem]:w-80 @[64rem]:w-[26rem]"
        columns={columns}
        rows={rows}
        getId={(entry) => entry.id}
        getName={(entry) => entry.prompt}
        secondary={(entry) => `${entry.actor} · ${entry.workspace}`}
        sort={sort}
        onSort={toggleSort}
        selection={selection}
        onOpen={(entry) => openDetail(entry.id)}
        loading={loading || searchPending}
        card={(entry) => (
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <GuardrailPill guardrail={entry.guardrail} />
              <span className="type-ui-data text-[var(--muted-foreground)]">{entry.time}</span>
            </div>
            <p className="type-ui-meta text-[var(--muted-foreground)]">
              {entry.confidence}% confidence · {entry.sources.length} sources · {entry.latencyMs} ms
            </p>
            <ReviewedMark reviewed={reviewedLogs.has(entry.id)} />
          </div>
        )}
        empty={
          <EmptyState
            title="No entries match"
            body={
              route.query
                ? `Nothing matches “${route.query}”${guardrail === 'all' ? '' : ` with the outcome “${guardrail}”`}.`
                : `No answer ended as “${guardrail}” today.`
            }
            actionLabel="Clear filters"
            onAction={() => {
              setGuardrail('all');
              navigate({ query: '' }, 'replace');
            }}
          />
        }
      />
    </div>
  );
}
