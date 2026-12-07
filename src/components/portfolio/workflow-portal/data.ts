// Sample data for Lanes on the web. Every person, workspace and figure is
// fictional, and matches the Lanes mobile prototype (same product, same team).

export const PRODUCT_NAME = 'Lanes';

export type PortalTab = 'overview' | 'workspaces' | 'team' | 'copilot-logs' | 'automations' | 'settings';

export interface NavItem {
  key: PortalTab;
  /** Page title and full rail label. */
  label: string;
  /** Label for the bottom bar and the icon rail. */
  short: string;
  icon: string;
  /** What the header search filters on this view. */
  searchLabel: string;
}

export const NAV: NavItem[] = [
  { key: 'overview', label: 'Overview', short: 'Home', icon: 'space_dashboard', searchLabel: 'Search workspaces' },
  { key: 'workspaces', label: 'Workspaces', short: 'Spaces', icon: 'workspaces', searchLabel: 'Search workspaces' },
  { key: 'team', label: 'Team & access', short: 'Team', icon: 'groups', searchLabel: 'Search people' },
  { key: 'copilot-logs', label: 'Copilot audit log', short: 'Audit', icon: 'fact_check', searchLabel: 'Search audit log' },
  { key: 'automations', label: 'Automations', short: 'Rules', icon: 'bolt', searchLabel: 'Search rules' },
  { key: 'settings', label: 'Settings', short: 'Settings', icon: 'settings', searchLabel: 'Search settings' },
];

export const isPortalTab = (value: string | null): value is PortalTab => NAV.some((item) => item.key === value);

/** The signed-in user. Fictional, like everyone else in the app. */
export const CURRENT_USER = {
  id: 'usr-noor',
  name: 'Noor Hale',
  title: 'Platform Lead',
  email: 'noor@lanes.example',
};

/* ── Workspaces ─────────────────────────────────────────────── */

export type Health = 'On track' | 'Needs review' | 'At risk';
export const HEALTH_ORDER: Health[] = ['On track', 'Needs review', 'At risk'];

export interface Workspace {
  id: string;
  name: string;
  icon: string;
  lead: string;
  members: number;
  docs: number;
  health: Health;
  velocity: number;
  openReviews: number;
  summary: string;
}

export const INITIAL_WORKSPACES: Workspace[] = [
  {
    id: 'ws-ds',
    name: 'Design System v3',
    icon: 'palette',
    lead: 'Sara Kim',
    members: 8,
    docs: 24,
    health: 'Needs review',
    velocity: 95,
    openReviews: 3,
    summary:
      'Fourteen components are in review. The typography scale and elevation tokens need sign-off before Monday’s developer handoff.',
  },
  {
    id: 'ws-ux',
    name: 'UX Research Q4',
    icon: 'psychology',
    lead: 'Mia Chen',
    members: 5,
    docs: 12,
    health: 'On track',
    velocity: 78,
    openReviews: 0,
    summary:
      'Q4 research is final with 24 participants. Task completion rose from 55% to 89% with the new navigation pattern.',
  },
  {
    id: 'ws-mk',
    name: 'Marketing Launch',
    icon: 'campaign',
    lead: 'James Lowe',
    members: 12,
    docs: 36,
    health: 'On track',
    velocity: 88,
    openReviews: 1,
    summary:
      'The launch plan is on schedule. Engagement dipped 12% week over week, and one campaign brief is waiting for approval.',
  },
  {
    id: 'ws-pr',
    name: 'Product Roadmap',
    icon: 'map',
    lead: 'Alex Rivera',
    members: 6,
    docs: 8,
    health: 'Needs review',
    velocity: 62,
    openReviews: 2,
    summary: 'Two roadmap proposals need a decision before sprint planning closes tomorrow at 17:00.',
  },
  {
    id: 'ws-qa',
    name: 'QA Testing Sprint',
    icon: 'bug_report',
    lead: 'Tariq Mansour',
    members: 4,
    docs: 15,
    health: 'At risk',
    velocity: 45,
    openReviews: 0,
    summary:
      'Paused. The sprint is blocked on SAML metadata validation from the identity team, and velocity has fallen for three sprints.',
  },
  {
    id: 'ws-q1',
    name: 'Q1 Planning 2026',
    icon: 'event',
    lead: 'Alex Rivera',
    members: 7,
    docs: 5,
    health: 'On track',
    velocity: 71,
    openReviews: 0,
    summary: 'A new cross-functional workspace for Design, Engineering and Product. Initial documents and templates are set up.',
  },
];

/* ── People ─────────────────────────────────────────────────── */

export type AccessRole = 'Admin' | 'Editor' | 'Viewer';
export const ACCESS_ROLES: AccessRole[] = ['Admin', 'Editor', 'Viewer'];
export type Presence = 'Online' | 'In review' | 'Focus' | 'Away' | 'Invited';

export interface Member {
  id: string;
  name: string;
  email: string;
  title: string;
  workspace: string;
  access: AccessRole;
  presence: Presence;
  /** Minutes since last activity; drives the sort and the label. */
  lastActiveMin: number;
}

export const INITIAL_MEMBERS: Member[] = [
  { id: 'usr-noor', name: 'Noor Hale', email: 'noor@lanes.example', title: 'Platform Lead', workspace: 'Design System v3', access: 'Admin', presence: 'Online', lastActiveMin: 0 },
  { id: 'usr-sara', name: 'Sara Kim', email: 'sara@lanes.example', title: 'Design Lead', workspace: 'Design System v3', access: 'Admin', presence: 'Online', lastActiveMin: 5 },
  { id: 'usr-james', name: 'James Lowe', email: 'james@lanes.example', title: 'Marketing Manager', workspace: 'Marketing Launch', access: 'Editor', presence: 'In review', lastActiveMin: 12 },
  { id: 'usr-mia', name: 'Mia Chen', email: 'mia@lanes.example', title: 'UX Researcher', workspace: 'UX Research Q4', access: 'Editor', presence: 'Online', lastActiveMin: 28 },
  { id: 'usr-alex', name: 'Alex Rivera', email: 'alex@lanes.example', title: 'Product Manager', workspace: 'Product Roadmap', access: 'Admin', presence: 'Away', lastActiveMin: 60 },
  { id: 'usr-tariq', name: 'Tariq Mansour', email: 'tariq@lanes.example', title: 'QA Engineer', workspace: 'QA Testing Sprint', access: 'Editor', presence: 'Focus', lastActiveMin: 95 },
  { id: 'usr-priya', name: 'Priya Nair', email: 'priya@lanes.example', title: 'Engineering Manager', workspace: 'Q1 Planning 2026', access: 'Viewer', presence: 'Away', lastActiveMin: 310 },
];

export function lastActiveLabel(minutes: number, presence: Presence): string {
  if (presence === 'Invited') return 'Invite sent';
  if (minutes <= 0) return 'Active now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  return `${hours} h ago`;
}

export const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/* ── Copilot audit log ──────────────────────────────────────── */

export type Guardrail = 'Verified' | 'Staged gate';

export interface AuditEntry {
  id: string;
  time: string;
  actor: string;
  workspace: string;
  prompt: string;
  answer: string;
  sources: string[];
  confidence: number;
  latencyMs: number;
  guardrail: Guardrail;
}

export const AUDIT_LOG: AuditEntry[] = [
  {
    id: 'log-908',
    time: '09:42:11',
    actor: 'Noor Hale',
    workspace: 'Design System v3',
    prompt: 'Summarise the unresolved review comments on the typography scale and elevation tokens.',
    answer: 'Four comments are open: two on heading line height, one on the elevation scale naming and one on dark-theme shadows.',
    sources: ['Sprint dashboard', 'Sara’s review notes', 'Token changelog', 'Component review thread'],
    confidence: 97,
    latencyMs: 640,
    guardrail: 'Verified',
  },
  {
    id: 'log-907',
    time: '09:31:04',
    actor: 'Mia Chen',
    workspace: 'UX Research Q4',
    prompt: 'What did the Q4 research find about the new navigation pattern?',
    answer: 'Task completion rose from 55% to 89%, and 78% of participants preferred the card-based workspace view.',
    sources: ['Maze results', 'Q4 research report', 'Participant notes'],
    confidence: 94,
    latencyMs: 780,
    guardrail: 'Verified',
  },
  {
    id: 'log-906',
    time: '09:18:47',
    actor: 'Tariq Mansour',
    workspace: 'QA Testing Sprint',
    prompt: 'Send an escalation nudge to the identity team about the SAML metadata blocker.',
    answer: 'A message to the identity team was drafted and held for sign-off, because confidence was below the 85% threshold.',
    sources: ['QA sprint board', 'Identity team channel'],
    confidence: 82,
    latencyMs: 520,
    guardrail: 'Staged gate',
  },
  {
    id: 'log-905',
    time: '08:55:29',
    actor: 'James Lowe',
    workspace: 'Marketing Launch',
    prompt: 'Why is engagement declining in Marketing Launch this week?',
    answer: 'Engagement is down 12% week over week. Two campaign briefs moved to async review, which cut comments but not delivery.',
    sources: ['Workspace metrics', 'Analytics', 'Campaign brief v4', 'Launch plan', 'Weekly digest'],
    confidence: 91,
    latencyMs: 710,
    guardrail: 'Verified',
  },
  {
    id: 'log-904',
    time: '08:41:02',
    actor: 'Alex Rivera',
    workspace: 'Product Roadmap',
    prompt: 'What is due this sprint?',
    answer: 'Three items are in progress: the UX research presentation, mobile wireframes and the API documentation.',
    sources: ['Sprint dashboard', 'Roadmap proposals', 'Planning notes'],
    confidence: 96,
    latencyMs: 590,
    guardrail: 'Verified',
  },
  {
    id: 'log-903',
    time: '08:20:15',
    actor: 'Sara Kim',
    workspace: 'Design System v3',
    prompt: 'Do the updated colour tokens meet WCAG 2.2 AA?',
    answer: 'Yes. All text pairs pass 4.5:1 and interface boundaries pass 3:1 in light and dark.',
    sources: ['Token changelog', 'Contrast report'],
    confidence: 99,
    latencyMs: 830,
    guardrail: 'Verified',
  },
  {
    id: 'log-902',
    time: '08:02:33',
    actor: 'Alex Rivera',
    workspace: 'Q1 Planning 2026',
    prompt: 'Draft a kickoff agenda and assign owners for each item.',
    answer: 'An agenda was drafted. Assigning owners was held for sign-off because only one source document exists so far.',
    sources: ['Workspace templates'],
    confidence: 79,
    latencyMs: 1240,
    guardrail: 'Staged gate',
  },
  {
    id: 'log-901',
    time: '07:48:09',
    actor: 'Noor Hale',
    workspace: 'Design System v3',
    prompt: 'Which workspaces are most active?',
    answer: 'Design System v3 leads at 95% velocity, followed by Marketing Launch at 88% and UX Research Q4 at 78%.',
    sources: ['Workspace metrics', 'Sprint dashboard', 'Analytics', 'Activity feed', 'Weekly digest', 'Team directory'],
    confidence: 95,
    latencyMs: 910,
    guardrail: 'Verified',
  },
];

/* ── Automations ────────────────────────────────────────────── */

export interface Rule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
  /** When set, the rule cannot be paused; the text says why. */
  locked?: string;
  runs7d: number;
  lastRun: string;
}

export const INITIAL_RULES: Rule[] = [
  {
    id: 'rule-digest',
    name: 'Overdue review digest',
    trigger: 'A design or document review is more than 24 hours overdue',
    action: 'Stage a cited Copilot summary in the morning briefing',
    enabled: true,
    runs7d: 12,
    lastRun: 'Today, 07:30',
  },
  {
    id: 'rule-velocity',
    name: 'Sprint velocity drift alert',
    trigger: 'A workspace’s velocity drops below 75%',
    action: 'Flag the workspace as at risk and draft a root-cause brief',
    enabled: true,
    runs7d: 3,
    lastRun: 'Yesterday, 16:05',
  },
  {
    id: 'rule-gate',
    name: 'Low-confidence gate',
    trigger: 'Copilot’s citation confidence is below 85%',
    action: 'Make the answer read-only and require a human sign-off',
    enabled: true,
    locked: 'Required by your plan. This rule cannot be paused.',
    runs7d: 2,
    lastRun: 'Today, 09:18',
  },
  {
    id: 'rule-sprint-end',
    name: 'Sprint-end reminder',
    trigger: 'A sprint closes within 24 hours with items still in progress',
    action: 'Notify the workspace lead with the open items',
    enabled: false,
    runs7d: 0,
    lastRun: 'Paused 3 weeks ago',
  },
];

/* ── Overview figures ───────────────────────────────────────── */

export type Period = '7d' | '30d' | 'QTD';
export const PERIODS: { value: Period; label: string; name: string }[] = [
  { value: '7d', label: '7 days', name: 'last 7 days' },
  { value: '30d', label: '30 days', name: 'last 30 days' },
  { value: 'QTD', label: 'Quarter', name: 'quarter to date' },
];

export const PERIOD_FIGURES: Record<Period, { adoption: number; adoptionDelta: number; accuracy: number; answers: number }> = {
  '7d': { adoption: 94, adoptionDelta: 1.8, accuracy: 98.9, answers: 412 },
  '30d': { adoption: 92, adoptionDelta: 6.4, accuracy: 98.4, answers: 1684 },
  QTD: { adoption: 89, adoptionDelta: 9.1, accuracy: 97.8, answers: 4120 },
};

/* ── Settings ───────────────────────────────────────────────── */

export interface PortalSettings {
  orgName: string;
  minConfidence: string;
  retention: string;
  sourceGrounding: boolean;
  humanSignOff: boolean;
}

export const INITIAL_SETTINGS: PortalSettings = {
  orgName: 'Lanes Platform Team',
  minConfidence: '85',
  retention: '90',
  sourceGrounding: true,
  humanSignOff: true,
};

export const RETENTION_OPTIONS = [
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
  { value: '365', label: '1 year' },
];
