'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Button, Icon, Input } from '@/design-system';
import { ACCESS_ROLES, lastActiveLabel, type AccessRole, type Member } from './data';
import { Segmented } from './controls';
import { BulkBar, DataTable, SortSelect, type Column } from './DataTable';
import { Drawer } from './Drawer';
import { matchesQuery, sortRows, useSelection, useSort, useStagedLoading } from './hooks';
import { EmptyState, PageHeader, PersonAvatar, PresencePill, ResultCount } from './parts';
import { usePortal } from './store';

type AccessFilter = 'all' | AccessRole;

const ACCESSORS: Record<string, (member: Member) => string | number> = {
  name: (member) => member.name,
  title: (member) => member.title,
  workspace: (member) => member.workspace,
  access: (member) => ACCESS_ROLES.indexOf(member.access),
  active: (member) => member.lastActiveMin,
};

const SORT_OPTIONS = [
  { key: 'name', label: 'Name' },
  { key: 'access', label: 'Access' },
  { key: 'active', label: 'Last active' },
];

export const ACCESS_HELP: Record<AccessRole, string> = {
  Admin: 'Manages people, rules and settings.',
  Editor: 'Creates and edits documents and reviews.',
  Viewer: 'Reads documents and Copilot answers.',
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function InviteDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { members, inviteMember } = usePortal();
  const [email, setEmail] = useState('');
  const [access, setAccess] = useState<AccessRole>('Editor');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const close = () => {
    setEmail('');
    setAccess('Editor');
    setError('');
    onClose();
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = email.trim().toLowerCase();
    let problem = '';
    if (!value) problem = 'Enter an email address.';
    else if (!EMAIL.test(value)) problem = 'Enter a full email address, like name@lanes.example.';
    else if (members.some((member) => member.email.toLowerCase() === value)) problem = 'That person is already on the team.';
    if (problem) {
      setError(problem);
      inputRef.current?.focus();
      return;
    }
    inviteMember(value, access);
    close();
  };

  return (
    <Drawer
      open={open}
      onClose={close}
      title="Invite a teammate"
      subtitle="They get an email with a link to join."
      icon="person_add"
      footer={
        <>
          <Button type="submit" form="lanes-invite-form" variant="primary" size="sm" leftIcon={<Icon name="send" size="sm" className="rtl-mirror" />}>
            Send invitation
          </Button>
          <Button type="button" variant="tertiary" size="sm" onClick={close}>
            Cancel
          </Button>
        </>
      }
    >
      <form id="lanes-invite-form" noValidate onSubmit={submit} className="flex flex-col gap-5">
        <Input
          ref={inputRef}
          data-autofocus
          type="email"
          label="Work email"
          autoComplete="off"
          placeholder="name@lanes.example"
          value={email}
          error={error || undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError('');
          }}
        />
        <div className="flex flex-col gap-2">
          <p aria-hidden="true" className="type-ui-body font-medium text-[var(--foreground)]">
            Access
          </p>
          <Segmented label="Access" value={access} onChange={setAccess} options={ACCESS_ROLES.map((role) => ({ value: role, label: role }))} />
          <p className="type-ui-label font-normal text-[var(--muted-foreground)]">{ACCESS_HELP[access]}</p>
        </div>
      </form>
    </Drawer>
  );
}

export function TeamTab() {
  const { members, route, navigate, openDetail, remind, searchPending } = usePortal();
  const loading = useStagedLoading('team');
  const [access, setAccess] = useState<AccessFilter>('all');
  const [inviting, setInviting] = useState(false);
  const { sort, setSort, toggleSort } = useSort({ key: 'name', dir: 'asc' });

  const rows = useMemo(
    () =>
      sortRows(
        members.filter(
          (member) =>
            (access === 'all' || member.access === access) &&
            matchesQuery(route.query, [member.name, member.email, member.title, member.workspace, member.access, member.presence])
        ),
        sort,
        ACCESSORS
      ),
    [members, access, route.query, sort]
  );
  const selection = useSelection(rows.map((member) => member.id));

  const columns: Column<Member>[] = [
    { key: 'title', header: 'Title', sortable: true, className: 'hidden @[44rem]:table-cell', cell: (member) => member.title },
    { key: 'workspace', header: 'Workspace', sortable: true, className: 'hidden @[54rem]:table-cell', cell: (member) => member.workspace },
    { key: 'access', header: 'Access', sortable: true, cell: (member) => <span className="font-medium">{member.access}</span> },
    { key: 'presence', header: 'Status', cell: (member) => <PresencePill presence={member.presence} /> },
    {
      key: 'active',
      header: 'Last active',
      sortable: true,
      className: 'hidden @[60rem]:table-cell',
      cell: (member) => (
        <span className="type-ui-label font-normal text-[var(--muted-foreground)]">{lastActiveLabel(member.lastActiveMin, member.presence)}</span>
      ),
    },
  ];

  const filterOptions = [
    { value: 'all' as const, label: 'All', meta: members.length },
    ...ACCESS_ROLES.map((value) => ({ value, label: value, meta: members.filter((member) => member.access === value).length })),
  ];

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      <PageHeader title="Team & access" description="Who is on the team, where they work and what they are allowed to change.">
        <Button type="button" variant="primary" size="sm" aria-haspopup="dialog" onClick={() => setInviting(true)} leftIcon={<Icon name="person_add" size="sm" />}>
          Invite teammate
        </Button>
      </PageHeader>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <Segmented label="Filter by access" value={access} onChange={setAccess} options={filterOptions} />
        <ResultCount shown={rows.length} total={members.length} noun="people" />
        <SortSelect options={SORT_OPTIONS} sort={sort} onChange={setSort} />
      </div>

      <BulkBar count={selection.count} noun={selection.count === 1 ? 'person' : 'people'} onClear={selection.clear}>
        <Button
          type="button"
          variant="primary"
          size="sm"
          leftIcon={<Icon name="notifications" size="sm" />}
          onClick={() => {
            remind(selection.ids);
            selection.clear();
          }}
        >
          Send review reminder
        </Button>
      </BulkBar>

      <DataTable
        caption="Team members"
        nameHeader="Member"
        nameSortKey="name"
        columns={columns}
        rows={rows}
        getId={(member) => member.id}
        getName={(member) => member.name}
        leading={(member) => <PersonAvatar name={member.name} />}
        secondary={(member) => member.email}
        sort={sort}
        onSort={toggleSort}
        selection={selection}
        onOpen={(member) => openDetail(member.id)}
        loading={loading || searchPending}
        card={(member) => (
          <div className="flex flex-col gap-2">
            <p className="type-ui-body text-[var(--foreground)]">
              {member.title} · {member.workspace}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <PresencePill presence={member.presence} />
              <span className="type-ui-meta text-[var(--muted-foreground)]">
                {member.access} · {lastActiveLabel(member.lastActiveMin, member.presence)}
              </span>
            </div>
          </div>
        )}
        empty={
          <EmptyState
            title="No one matches"
            body={
              route.query
                ? `Nothing matches “${route.query}”${access === 'all' ? '' : ` with ${access} access`}.`
                : `No one has ${access} access yet.`
            }
            actionLabel="Clear filters"
            onAction={() => {
              setAccess('all');
              navigate({ query: '' }, 'replace');
            }}
          />
        }
      />

      <InviteDrawer open={inviting} onClose={() => setInviting(false)} />
    </div>
  );
}
