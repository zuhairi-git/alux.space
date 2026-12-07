'use client';

import React, { useRef } from 'react';
import { Button, Icon } from '@/design-system';
import { ACCESS_ROLES, AUDIT_LOG, CURRENT_USER, lastActiveLabel, type AuditEntry, type Member, type Workspace } from './data';
import { ReviewedMark } from './AuditTab';
import { Segmented } from './controls';
import { Drawer, Fact } from './Drawer';
import { GuardrailPill, HealthPill, Meter, PersonAvatar, PresencePill } from './parts';
import { plural, usePortal } from './store';
import { ACCESS_HELP } from './TeamTab';

// The detail drawers, one per kind of row. Which one is open comes from the
// URL (?detail=<id>), so a row can be linked to and Back closes it.

/** Keeps the last row on screen while its drawer animates out. */
function useLast<T>(value: T | undefined): T | undefined {
  const ref = useRef(value);
  if (value !== undefined) ref.current = value;
  return ref.current;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="type-ui-label text-[var(--muted-foreground)]">{children}</h3>;
}

function WorkspaceDrawer({ workspace, open }: { workspace: Workspace; open: boolean }) {
  const { closeDetail, navigate, signOff, copilot } = usePortal();
  const activity = AUDIT_LOG.filter((entry) => entry.workspace === workspace.name).slice(0, 3);

  return (
    <Drawer
      open={open}
      onClose={closeDetail}
      title={workspace.name}
      subtitle={`Led by ${workspace.lead}`}
      icon={workspace.icon}
      footer={
        <>
          {workspace.openReviews > 0 ? (
            <Button type="button" variant="primary" size="sm" onClick={() => signOff([workspace.id])} leftIcon={<Icon name="check" size="sm" />}>
              Sign off {plural(workspace.openReviews, 'review')}
            </Button>
          ) : (
            <p className="me-auto inline-flex items-center gap-1.5 type-ui-label font-normal text-[var(--muted-foreground)]">
              <Icon name="check_circle" size="xs" className="text-[var(--color-success)]" />
              <span>No reviews waiting</span>
            </p>
          )}
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              closeDetail();
              copilot.ask(`Give me a status summary for ${workspace.name}`);
            }}
            leftIcon={<Icon name="auto_awesome" size="sm" />}
          >
            Ask Copilot
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col items-start gap-3">
          <HealthPill health={workspace.health} />
          <p className="type-ui-body text-[var(--foreground)]">{workspace.summary}</p>
        </div>

        <dl className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <Fact label="Velocity this sprint">
              <Meter value={workspace.velocity} label={`${workspace.name} velocity`} />
            </Fact>
          </div>
          <Fact label="Open reviews">
            <span className="type-ui-data">{workspace.openReviews}</span>
          </Fact>
          <Fact label="Members">
            <span className="type-ui-data">{workspace.members}</span>
          </Fact>
          <Fact label="Documents">
            <span className="type-ui-data">{workspace.docs}</span>
          </Fact>
          <Fact label="Lead">
            <span className="flex items-center gap-2">
              <PersonAvatar name={workspace.lead} />
              <span>{workspace.lead}</span>
            </span>
          </Fact>
        </dl>

        <section className="flex flex-col gap-2">
          <SectionTitle>Copilot activity today</SectionTitle>
          {activity.length === 0 ? (
            <p className="type-ui-body text-[var(--muted-foreground)]">No one has asked Copilot about this workspace today.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {activity.map((entry) => (
                <li key={entry.id}>
                  <Button
                    type="button"
                    variant="tertiary"
                    size="sm"
                    aria-haspopup="dialog"
                    onClick={() => navigate({ tab: 'copilot-logs', detail: entry.id })}
                    className="h-auto! w-full justify-start! gap-3! rounded-xl! border border-[var(--border-strong)] px-3! py-2 text-left text-[var(--foreground)]! rtl:text-right"
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="line-clamp-2 whitespace-normal type-ui-body font-medium">{entry.prompt}</span>
                      <span className="type-ui-meta text-[var(--muted-foreground)]">
                        {entry.time} · {entry.actor} · {entry.confidence}% confidence
                      </span>
                    </span>
                    <Icon name="chevron_right" size="sm" className="rtl-mirror text-[var(--muted-foreground)]" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Drawer>
  );
}

function MemberDrawer({ member, open }: { member: Member; open: boolean }) {
  const { closeDetail, setAccess, remind } = usePortal();
  const isSelf = member.id === CURRENT_USER.id;

  return (
    <Drawer
      open={open}
      onClose={closeDetail}
      title={member.name}
      subtitle={member.title}
      footer={
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isSelf}
          onClick={() => remind([member.id])}
          leftIcon={<Icon name="notifications" size="sm" />}
        >
          Send review reminder
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <PersonAvatar name={member.name} size="lg" />
          <div className="flex min-w-0 flex-col items-start gap-1.5">
            <p className="max-w-full break-all type-ui-data text-[var(--foreground)]">{member.email}</p>
            <PresencePill presence={member.presence} />
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3">
          <Fact label="Workspace">{member.workspace}</Fact>
          <Fact label="Last active">{lastActiveLabel(member.lastActiveMin, member.presence)}</Fact>
        </dl>

        <section className="flex flex-col gap-2">
          <SectionTitle>Access</SectionTitle>
          <Segmented
            label={`Access for ${member.name}`}
            value={member.access}
            onChange={(access) => setAccess(member.id, access)}
            options={ACCESS_ROLES.map((role) => ({ value: role, label: role }))}
            disabled={isSelf}
          />
          <p className="type-ui-label font-normal text-[var(--muted-foreground)]">
            {isSelf ? 'You cannot change your own access. Ask another admin.' : ACCESS_HELP[member.access]}
          </p>
        </section>
      </div>
    </Drawer>
  );
}

function AuditDrawer({ entry, open }: { entry: AuditEntry; open: boolean }) {
  const { closeDetail, navigate, workspaces, reviewedLogs, markReviewed } = usePortal();
  const reviewed = reviewedLogs.has(entry.id);
  const workspace = workspaces.find((ws) => ws.name === entry.workspace);

  return (
    <Drawer
      open={open}
      onClose={closeDetail}
      title={`Audit entry ${entry.id.replace('log-', '')}`}
      subtitle={`${entry.time} · ${entry.actor} · ${entry.workspace}`}
      icon="fact_check"
      footer={
        <>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={reviewed}
            onClick={() => markReviewed([entry.id])}
            leftIcon={<Icon name="check" size="sm" />}
          >
            {reviewed ? 'Reviewed' : 'Mark as reviewed'}
          </Button>
          {workspace && (
            <Button type="button" variant="tertiary" size="sm" aria-haspopup="dialog" onClick={() => navigate({ tab: 'workspaces', detail: workspace.id })}>
              Open workspace
            </Button>
          )}
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3">
          <GuardrailPill guardrail={entry.guardrail} />
          <ReviewedMark reviewed={reviewed} />
        </div>

        <section className="flex flex-col gap-2">
          <SectionTitle>Prompt</SectionTitle>
          <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-2)] p-3 type-ui-body text-[var(--foreground)]">{entry.prompt}</p>
        </section>

        <section className="flex flex-col gap-2">
          <SectionTitle>Answer</SectionTitle>
          <p className="type-ui-body text-[var(--foreground)]">{entry.answer}</p>
          {entry.guardrail === 'Staged gate' && (
            <p className="flex items-start gap-1.5 type-ui-label font-normal text-[var(--muted-foreground)]">
              <Icon name="lock" size="xs" className="mt-0.5 text-[var(--color-warning)]" />
              <span>Held by the low-confidence gate until a person signs it off.</span>
            </p>
          )}
        </section>

        <dl className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <Fact label="Citation confidence">
              <Meter value={entry.confidence} label="Citation confidence" />
            </Fact>
          </div>
          <Fact label="Latency">
            <span className="type-ui-data">{entry.latencyMs} ms</span>
          </Fact>
          <Fact label="Sources cited">
            <span className="type-ui-data">{entry.sources.length}</span>
          </Fact>
        </dl>

        <section className="flex flex-col gap-2">
          <SectionTitle>Sources</SectionTitle>
          <ul className="flex flex-col">
            {entry.sources.map((source) => (
              <li key={source} className="flex items-center gap-2 border-t border-[var(--border-subtle)] py-2 type-ui-body text-[var(--foreground)] first:border-t-0">
                <Icon name="description" size="xs" className="text-[var(--muted-foreground)]" />
                <span>{source}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Drawer>
  );
}

export function DetailDrawers() {
  const { route, workspaces, members } = usePortal();
  const workspace = useLast(workspaces.find((ws) => ws.id === route.detail));
  const member = useLast(members.find((item) => item.id === route.detail));
  const entry = useLast(AUDIT_LOG.find((item) => item.id === route.detail));
  // The live record, so the drawer reflects a sign-off or an access change.
  const liveWorkspace = workspace && (workspaces.find((ws) => ws.id === workspace.id) ?? workspace);
  const liveMember = member && (members.find((item) => item.id === member.id) ?? member);

  return (
    <>
      {liveWorkspace && <WorkspaceDrawer workspace={liveWorkspace} open={route.detail === liveWorkspace.id} />}
      {liveMember && <MemberDrawer member={liveMember} open={route.detail === liveMember.id} />}
      {entry && <AuditDrawer entry={entry} open={route.detail === entry.id} />}
    </>
  );
}
