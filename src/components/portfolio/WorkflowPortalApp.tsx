'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeSwitch from '@/components/ThemeSwitch';
import { Badge, BrandLogo, Button, Icon, Input } from '@/design-system';
import { useLanguage } from '@/context/LanguageContext';
import { localizePath } from '@/i18n';

type PortalTab =
  | 'overview'
  | 'workspaces'
  | 'team'
  | 'copilot-logs'
  | 'automations'
  | 'settings';

interface WorkspaceRow {
  id: string;
  name: string;
  lead: string;
  members: number;
  sprintHealth: 'On Track' | 'Needs Review' | 'At Risk';
  velocityPct: number;
  openReviews: number;
  summary: string;
}

interface CopilotAuditRow {
  id: string;
  timestamp: string;
  actor: string;
  workspace: string;
  prompt: string;
  citations: number;
  confidence: number;
  latencyMs: number;
  guardrail: 'Verified' | 'Staged Gate';
}

interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
}

const INITIAL_WORKSPACES: WorkspaceRow[] = [
  {
    id: 'ws-ds3',
    name: 'Alux Design System v2.0',
    lead: 'Ali Al-Zuhairi',
    members: 14,
    sprintHealth: 'Needs Review',
    velocityPct: 91,
    openReviews: 3,
    summary: '4-tier token migration complete; 3 RTL component diffs awaiting final sign-off.',
  },
  {
    id: 'ws-mi',
    name: 'Market Intelligence Mobile',
    lead: 'Mia Lindqvist',
    members: 9,
    sprintHealth: 'On Track',
    velocityPct: 96,
    openReviews: 0,
    summary: 'SEC 10-K inline citation chips shipped across iOS 26 and Android 16.',
  },
  {
    id: 'ws-hc',
    name: 'Clinical Intake Governance',
    lead: 'Dr. Mikko Korhonen',
    members: 11,
    sprintHealth: 'On Track',
    velocityPct: 88,
    openReviews: 1,
    summary: 'EU MDR immutable consent log passed security review; nurse pre-op queue in QA.',
  },
  {
    id: 'ws-growth',
    name: 'Q3 Self-Serve Onboarding',
    lead: 'Sara Nieminen',
    members: 7,
    sprintHealth: 'At Risk',
    velocityPct: 68,
    openReviews: 4,
    summary: 'Blocked on SSO SAML metadata validation from enterprise identity team.',
  },
];

const AUDIT_LOGS: CopilotAuditRow[] = [
  {
    id: 'log-901',
    timestamp: '09:42:11',
    actor: 'Ali Al-Zuhairi',
    workspace: 'Alux Design System v2.0',
    prompt: 'Summarize unresolved RTL focus-order comments across PR-412 and PR-418',
    citations: 4,
    confidence: 97,
    latencyMs: 640,
    guardrail: 'Verified',
  },
  {
    id: 'log-902',
    timestamp: '09:31:04',
    actor: 'Mia Lindqvist',
    workspace: 'Market Intelligence Mobile',
    prompt: 'Draft release notes comparing iOS 26 capsule nav vs Android 16 M3 bar',
    citations: 3,
    confidence: 94,
    latencyMs: 780,
    guardrail: 'Verified',
  },
  {
    id: 'log-903',
    timestamp: '09:18:47',
    actor: 'Sara Nieminen',
    workspace: 'Q3 Self-Serve Onboarding',
    prompt: 'Dispatch escalation nudge to @platform-sec on SAML metadata blocker',
    citations: 2,
    confidence: 86,
    latencyMs: 520,
    guardrail: 'Staged Gate',
  },
  {
    id: 'log-904',
    timestamp: '08:55:29',
    actor: 'Dr. Mikko Korhonen',
    workspace: 'Clinical Intake Governance',
    prompt: 'Cross-check HL7 allergy alert copy against clinical safety checklist',
    citations: 5,
    confidence: 99,
    latencyMs: 710,
    guardrail: 'Verified',
  },
];

const TEAM_ROSTER = [
  { name: 'Ali Al-Zuhairi', role: 'Product Owner & Design Lead', workspace: 'Alux Design System v2.0', status: 'Online' },
  { name: 'Mia Lindqvist', role: 'Staff Mobile Engineer', workspace: 'Market Intelligence Mobile', status: 'Online' },
  { name: 'Dr. Mikko Korhonen', role: 'Clinical Domain Advisor', workspace: 'Clinical Intake Governance', status: 'In Review' },
  { name: 'Sara Nieminen', role: 'Growth Product Manager', workspace: 'Q3 Self-Serve Onboarding', status: 'Online' },
  { name: 'Tariq Mansour', role: 'AI Systems Engineer', workspace: 'Alux Design System v2.0', status: 'Focus Mode' },
];

const INITIAL_RULES: AutomationRule[] = [
  {
    id: 'rule-1',
    name: 'Overdue Design Review Digest',
    trigger: 'IF PR / Figma review > 24h overdue',
    action: 'THEN stage cited Copilot summary in Morning Briefing',
    enabled: true,
  },
  {
    id: 'rule-2',
    name: 'Sprint Velocity Drift Alert',
    trigger: 'IF workspace velocity drops below 75%',
    action: 'THEN flag workspace At Risk & draft blocker root-cause brief',
    enabled: true,
  },
  {
    id: 'rule-3',
    name: 'Low-Confidence Hallucination Gate',
    trigger: 'IF Copilot citation confidence < 85%',
    action: 'THEN downgrade to Read-Only & require human sign-off',
    enabled: true,
  },
];

const NAV_SECTIONS: { key: PortalTab; label: string; icon: string }[] = [
  { key: 'overview', label: 'Executive Overview', icon: 'grid_view' },
  { key: 'workspaces', label: 'Workspaces', icon: 'groups' },
  { key: 'team', label: 'Team & Access', icon: 'account_circle' },
  { key: 'copilot-logs', label: 'Copilot Audit Logs', icon: 'smart_toy' },
  { key: 'automations', label: 'Automation Rules', icon: 'bolt' },
  { key: 'settings', label: 'Governance', icon: 'settings' },
];

export default function WorkflowPortalApp() {
  const { locale } = useLanguage();
  const [isEmbedded, setIsEmbedded] = useState(false);
  const [activeTab, setActiveTab] = useState<PortalTab>('overview');
  const [railCollapsed, setRailCollapsed] = useState(false);
  // null = not yet decided: the drawer follows the viewport through CSS (docked
  // from lg up, closed below), so neither phones nor desktops see it jump after
  // hydration. The mount effect below then resolves it to a real boolean.
  const [copilotOpen, setCopilotOpen] = useState<boolean | null>(null);
  const [period, setPeriod] = useState<'7d' | '30d' | 'QTD'>('30d');
  const [searchQuery, setSearchQuery] = useState('');

  const [workspaces, setWorkspaces] = useState<WorkspaceRow[]>(INITIAL_WORKSPACES);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string>(INITIAL_WORKSPACES[0].id);
  const [rules, setRules] = useState<AutomationRule[]>(INITIAL_RULES);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [copilotInput, setCopilotInput] = useState('');
  const [copilotMessages, setCopilotMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    {
      role: 'ai',
      text: 'Workspace Copilot active. 3 design reviews in Alux Design System v2.0 and 1 SAML blocker in Q3 Onboarding need attention.',
    },
  ]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const embedded = params.get('embed') === '1';
    setIsEmbedded(embedded);
    setCopilotOpen(!embedded && window.matchMedia('(min-width: 1024px)').matches);
    const tabParam = params.get('tab') as PortalTab | null;
    if (tabParam && NAV_SECTIONS.some((s) => s.key === tabParam)) {
      setActiveTab(tabParam);
    }
  }, []);

  const switchTab = (next: PortalTab) => {
    setActiveTab(next);
    if (typeof window !== 'undefined' && !isEmbedded) {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', next);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage((curr) => (curr === msg ? null : curr)), 2600);
  };

  const approveWorkspaceReviews = (id: string) => {
    setWorkspaces((prev) =>
      prev.map((ws) =>
        ws.id === id ? { ...ws, openReviews: 0, sprintHealth: 'On Track' } : ws
      )
    );
    showToast('Approved pending design reviews & synced workspace status.');
  };

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
    showToast('Updated automation policy guardrail.');
  };

  const handleCopilotSend = (promptText?: string) => {
    const msg = (promptText ?? copilotInput).trim();
    if (!msg) return;
    setCopilotInput('');
    const selectedWs = workspaces.find((w) => w.id === selectedWorkspaceId) ?? workspaces[0];

    let reply = `Synthesized across ${workspaces.length} workspaces (Confidence 96%): Sprint velocity averages 86%, with SAML SSO validation as the primary critical-path blocker.`;
    if (msg.toLowerCase().includes('risk') || msg.toLowerCase().includes('blocker')) {
      reply = `[Cited: q3-onboarding, PR-418] Q3 Self-Serve Onboarding is At Risk (68% velocity) due to pending SAML metadata. Recommended action: Stage escalation to @platform-sec.`;
    } else if (msg.toLowerCase().includes('selected') || msg.toLowerCase().includes('summary')) {
      reply = `[${selectedWs.name}] Lead: ${selectedWs.lead} · Velocity ${selectedWs.velocityPct}% · ${selectedWs.summary}`;
    }

    setCopilotMessages((prev) => [
      ...prev,
      { role: 'user', text: msg },
      { role: 'ai', text: reply },
    ]);
  };

  const filteredWorkspaces = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return workspaces;
    return workspaces.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.lead.toLowerCase().includes(q) ||
        w.sprintHealth.toLowerCase().includes(q)
    );
  }, [searchQuery, workspaces]);

  const selectedWorkspace =
    workspaces.find((w) => w.id === selectedWorkspaceId) ?? workspaces[0];

  const totalOpenReviews = workspaces.reduce((sum, w) => sum + w.openReviews, 0);

  return (
    <div className="min-h-screen h-screen flex flex-col bg-background text-foreground overflow-hidden" dir="ltr">
      {/* Top Desktop Studio Header */}
      <header className="h-14 shrink-0 px-4 border-b border-[var(--border-subtle)] bg-[var(--surface-1)] flex items-center justify-between gap-3 z-20">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            variant="icon"
            size="sm"
            aria-label="Toggle navigation rail"
            onClick={() => setRailCollapsed((c) => !c)}
            className="rounded-lg"
          >
            <Icon name="menu" size="sm" />
          </Button>

          {!isEmbedded && (
            <Link
              href={localizePath('/portfolio/workflow', locale)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg surface-elevated text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
            >
              <Icon name="arrow_back" size="xs" />
              <span className="hidden sm:inline">Case Study</span>
            </Link>
          )}

          <div className="flex items-center gap-2 min-w-0">
            <BrandLogo size="sm" tone="primary" label="none" />
            <div className="truncate">
              <span className="font-bold text-sm">Workflow Collaboration Portal</span>
              <span className="hidden md:inline font-mono-tabular text-xs text-[var(--muted-foreground)] ms-2">
                v3.2 Enterprise
              </span>
            </div>
          </div>
        </div>

        {/* Center Filter Input */}
        <div className="hidden md:block w-72 lg:w-80">
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter workspaces, leads, or status..."
            aria-label="Filter workspaces"
          />
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant={copilotOpen ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setCopilotOpen((o) => !o)}
            leftIcon={<Icon name="auto_awesome" size="xs" />}
            className="rounded-xl"
          >
            <span className="hidden sm:inline">Copilot</span>
          </Button>
          {!isEmbedded && <ThemeSwitch />}
        </div>
      </header>

      {/* 3-Zone Desktop Body */}
      <div className="flex-1 min-h-0 flex relative">
        {/* Zone 1: Collapsible Left Rail */}
        <aside
          className={`${
            railCollapsed ? 'w-16' : 'w-60'
          } hidden sm:flex flex-col justify-between shrink-0 border-e border-[var(--border-subtle)] bg-[var(--surface-1)] p-2.5 transition-all duration-200`}
        >
          <nav aria-label="Portal sections" className="space-y-1">
            {NAV_SECTIONS.map((sec) => {
              const active = activeTab === sec.key;
              return (
                <Button
                  key={sec.key}
                  variant={active ? 'primary' : 'tertiary'}
                  size="sm"
                  onClick={() => switchTab(sec.key)}
                  leftIcon={<Icon name={sec.icon} size="sm" />}
                  className={`w-full rounded-xl ${railCollapsed ? 'justify-center px-0' : 'justify-start'}`}
                >
                  {!railCollapsed && <span className="truncate">{sec.label}</span>}
                </Button>
              );
            })}
          </nav>

          {!railCollapsed && (
            <div className="rounded-2xl surface-elevated p-3 flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[var(--border-subtle)]">
                <Image src="/images/me/ali.png" alt="Ali Al-Zuhairi" fill sizes="32px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold truncate">Ali Al-Zuhairi</div>
                <div className="font-mono-tabular text-[10px] text-[var(--color-success)]">
                  Admin · Helsinki
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Zone 2: Fluid Main Stage */}
        <main className="flex-1 min-w-0 overflow-y-auto p-5 sm:p-7 space-y-6">
          {/* Mobile Section Strip */}
          <div className="flex sm:hidden gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {NAV_SECTIONS.map((sec) => (
              <Button
                key={sec.key}
                variant={activeTab === sec.key ? 'primary' : 'tertiary'}
                size="sm"
                onClick={() => switchTab(sec.key)}
                className="rounded-xl shrink-0"
              >
                {sec.label}
              </Button>
            ))}
          </div>

          {toastMessage && (
            <div className="rounded-2xl surface-panel border-[var(--color-success-border)] px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-[var(--color-success)]">
              <span className="inline-flex items-center gap-2">
                <Icon name="check_circle" size="sm" />
                {toastMessage}
              </span>
            </div>
          )}

          {/* TAB 1: EXECUTIVE OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="editorial-kicker text-[10px]">WORKSPACE TELEMETRY</span>
                  <h1 className="text-2xl font-extrabold tracking-tight">Executive Overview</h1>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-xl surface-panel">
                  {(['7d', '30d', 'QTD'] as const).map((p) => (
                    <Button
                      key={p}
                      variant={period === p ? 'primary' : 'tertiary'}
                      size="sm"
                      onClick={() => setPeriod(p)}
                      className="rounded-lg font-mono-tabular text-xs"
                    >
                      {p}
                    </Button>
                  ))}
                </div>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    label: 'Active Workspaces',
                    val: `${workspaces.length}`,
                    delta: '+2 this quarter',
                    icon: 'groups',
                  },
                  {
                    label: 'Copilot Adoption',
                    val: period === '7d' ? '94%' : period === '30d' ? '92%' : '89%',
                    delta: '+6.4% vs prior',
                    icon: 'auto_awesome',
                  },
                  {
                    label: 'Pending Sign-Offs',
                    val: `${totalOpenReviews}`,
                    delta: totalOpenReviews === 0 ? 'All clear ✓' : 'Actionable inline',
                    icon: 'task_alt',
                  },
                  {
                    label: 'Citation Accuracy',
                    val: '98.4%',
                    delta: 'Zero ungrounded writes',
                    icon: 'verified',
                  },
                ].map((kpi) => (
                  <div key={kpi.label} className="surface-panel rounded-2xl p-4 sm:p-5 space-y-2">
                    <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                      <span>{kpi.label}</span>
                      <Icon name={kpi.icon} size="xs" tone="primary" />
                    </div>
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-extrabold text-[var(--foreground)]">
                      {kpi.val}
                    </div>
                    <div className="font-mono-tabular text-[11px] text-[var(--primary)]">
                      {kpi.delta}
                    </div>
                  </div>
                ))}
              </div>

              {/* Workspace Health Matrix + Selected Inspector */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-7 surface-panel rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-bold text-base">Active Sprint Workspaces</h2>
                    <Button
                      variant="tertiary"
                      size="sm"
                      onClick={() => switchTab('workspaces')}
                      className="rounded-lg text-xs"
                    >
                      View Full Table →
                    </Button>
                  </div>

                  <div className="space-y-2.5">
                    {filteredWorkspaces.map((ws) => {
                      const isSel = ws.id === selectedWorkspace.id;
                      return (
                        <div
                          key={ws.id}
                          onClick={() => setSelectedWorkspaceId(ws.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') setSelectedWorkspaceId(ws.id);
                          }}
                          className={`rounded-xl p-3.5 border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                            isSel
                              ? 'surface-elevated border-[var(--primary)]'
                              : 'bg-[var(--surface-2)]/40 border-[var(--border-subtle)] hover:border-[var(--primary)]/40'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-bold text-sm truncate">{ws.name}</div>
                            <div className="text-xs text-[var(--muted-foreground)]">
                              Lead: {ws.lead} · {ws.members} members
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <Badge
                              variant={
                                ws.sprintHealth === 'On Track'
                                  ? 'success'
                                  : ws.sprintHealth === 'Needs Review'
                                  ? 'warning'
                                  : 'error'
                              }
                            >
                              {ws.sprintHealth}
                            </Badge>
                            <span className="font-mono-tabular text-xs font-bold">
                              {ws.velocityPct}%
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Workspace Live Triage Inspector */}
                <div className="xl:col-span-5 surface-panel rounded-2xl p-5 flex flex-col justify-between gap-4 border-[var(--border-strong)]">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="editorial-kicker text-[10px]">SELECTED WORKSPACE INSPECTOR</span>
                      <span className="font-mono-tabular text-xs text-[var(--muted-foreground)]">
                        {selectedWorkspace.openReviews} open reviews
                      </span>
                    </div>
                    <h3 className="text-lg font-bold">{selectedWorkspace.name}</h3>
                    <p className="text-xs sm:text-sm text-[var(--muted-foreground)] leading-relaxed">
                      {selectedWorkspace.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                    {selectedWorkspace.openReviews > 0 && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => approveWorkspaceReviews(selectedWorkspace.id)}
                        leftIcon={<Icon name="check" size="xs" />}
                        className="rounded-xl"
                      >
                        Approve {selectedWorkspace.openReviews} Reviews
                      </Button>
                    )}
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setCopilotOpen(true);
                        handleCopilotSend(`Give me a status summary for ${selectedWorkspace.name}`);
                      }}
                      leftIcon={<Icon name="auto_awesome" size="xs" />}
                      className="rounded-xl"
                    >
                      Ask Copilot
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WORKSPACES DIRECTORY */}
          {activeTab === 'workspaces' && (
            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-xl font-bold">All Workspaces ({filteredWorkspaces.length})</h1>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-start text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] text-xs text-[var(--muted-foreground)]">
                      <th className="py-3 text-start">Workspace</th>
                      <th className="py-3 text-start">Lead</th>
                      <th className="py-3 text-start">Status</th>
                      <th className="py-3 text-end">Velocity</th>
                      <th className="py-3 text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {filteredWorkspaces.map((ws) => (
                      <tr key={ws.id}>
                        <td className="py-3.5 font-semibold">{ws.name}</td>
                        <td className="py-3.5 text-[var(--muted-foreground)]">{ws.lead}</td>
                        <td className="py-3.5">
                          <Badge
                            variant={
                              ws.sprintHealth === 'On Track'
                                ? 'success'
                                : ws.sprintHealth === 'Needs Review'
                                ? 'warning'
                                : 'error'
                            }
                          >
                            {ws.sprintHealth}
                          </Badge>
                        </td>
                        <td className="py-3.5 text-end font-mono-tabular font-bold">
                          {ws.velocityPct}%
                        </td>
                        <td className="py-3.5 text-end">
                          <Button
                            variant="tertiary"
                            size="sm"
                            onClick={() => approveWorkspaceReviews(ws.id)}
                            disabled={ws.openReviews === 0}
                            className="rounded-lg"
                          >
                            {ws.openReviews > 0 ? `Sign off (${ws.openReviews})` : 'Synced'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: TEAM ROSTER */}
          {activeTab === 'team' && (
            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <h1 className="text-xl font-bold">Team &amp; Role Governance</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TEAM_ROSTER.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-2xl surface-elevated p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-bold text-sm">{member.name}</div>
                      <div className="text-xs text-[var(--muted-foreground)]">{member.role}</div>
                      <div className="font-mono-tabular text-[11px] text-[var(--primary)] mt-1">
                        {member.workspace}
                      </div>
                    </div>
                    <Badge variant="outline">{member.status}</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: COPILOT AUDIT LOGS */}
          {activeTab === 'copilot-logs' && (
            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <span className="editorial-kicker text-[10px]">AI GOVERNANCE &amp; TRACEABILITY</span>
                <h1 className="text-xl font-bold">Copilot Prompt &amp; Citation Audit Logs</h1>
              </div>
              <div className="space-y-3">
                {AUDIT_LOGS.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-2xl surface-elevated p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
                      <span className="text-[var(--primary)] font-bold">
                        [{log.timestamp}] {log.actor} · {log.workspace}
                      </span>
                      <div className="flex items-center gap-2">
                        <span>{log.citations} citations</span>
                        <span>· {log.confidence}% conf</span>
                        <span>· {log.latencyMs}ms</span>
                        <Badge variant={log.guardrail === 'Verified' ? 'success' : 'warning'}>
                          {log.guardrail}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm font-medium">{log.prompt}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: AUTOMATIONS */}
          {activeTab === 'automations' && (
            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div>
                <span className="editorial-kicker text-[10px]">DETERMINISTIC WORKFLOW TRIGGERS</span>
                <h1 className="text-xl font-bold">AI Alert &amp; Automation Rules</h1>
              </div>
              <div className="space-y-3">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-2xl surface-elevated p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-sm">{rule.name}</div>
                      <div className="font-mono-tabular text-xs text-[var(--primary)]">
                        {rule.trigger}
                      </div>
                      <div className="text-xs text-[var(--muted-foreground)]">{rule.action}</div>
                    </div>
                    <Button
                      variant={rule.enabled ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => toggleRule(rule.id)}
                      className="rounded-xl shrink-0"
                    >
                      {rule.enabled ? 'Enabled ✓' : 'Paused'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: GOVERNANCE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="surface-panel rounded-2xl p-6 space-y-4">
              <h1 className="text-xl font-bold">Enterprise AI &amp; Workspace Governance</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl surface-elevated p-4 space-y-1">
                  <div className="font-bold">Zero-Training Data Isolation</div>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Workspace documents and sprint threads are never used for external foundation model training.
                  </p>
                </div>
                <div className="rounded-2xl surface-elevated p-4 space-y-1">
                  <div className="font-bold">Mandatory Source Grounding</div>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Every Copilot summary attaches verifiable workspace document links and confidence telemetry.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Zone 3: Docked Context-Aware AI Copilot Drawer */}
        {copilotOpen !== false && (
          <aside
            className={`${copilotOpen === null ? 'hidden lg:flex' : 'flex'} w-80 lg:w-96 shrink-0 border-s border-[var(--border-subtle)] bg-[var(--surface-1)] flex-col`}
          >
            <div className="p-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon name="auto_awesome" size="sm" tone="primary" />
                <span className="font-bold text-sm">Workspace Copilot</span>
              </div>
              <Button
                variant="icon"
                size="sm"
                aria-label="Close Copilot drawer"
                onClick={() => setCopilotOpen(false)}
              >
                <Icon name="close" size="xs" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {copilotMessages.map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl p-3.5 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? '[background:var(--btn-primary-gradient)] text-[var(--text-on-primary)] ms-6'
                      : 'surface-elevated text-[var(--foreground)] me-4'
                  }`}
                >
                  {m.text}
                </div>
              ))}

              <div className="pt-2 space-y-1.5">
                <div className="editorial-kicker text-[10px]">QUICK PROMPTS</div>
                {[
                  'Identify top sprint blockers & risks',
                  'Give me a summary for selected workspace',
                ].map((preset) => (
                  <Button
                    key={preset}
                    variant="tertiary"
                    size="sm"
                    onClick={() => handleCopilotSend(preset)}
                    className="w-full justify-start rounded-xl border border-[var(--border-subtle)] text-xs"
                  >
                    {preset}
                  </Button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleCopilotSend();
              }}
              className="p-3 border-t border-[var(--border-subtle)] flex items-center gap-2"
            >
              <Input
                type="text"
                value={copilotInput}
                onChange={(e) => setCopilotInput(e.target.value)}
                placeholder="Ask Workspace Copilot..."
                aria-label="Ask Workspace Copilot"
              />
              <Button type="submit" variant="primary" size="sm" className="rounded-xl shrink-0">
                <Icon name="send" size="xs" />
              </Button>
            </form>
          </aside>
        )}
      </div>
    </div>
  );
}
