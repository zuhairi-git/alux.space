// Sample data for the Lanes prototype. Every person and figure is fictional.

export type TabKey = 'dashboard' | 'workspaces' | 'copilot' | 'notifications' | 'profile';
export const TAB_KEYS: readonly TabKey[] = ['dashboard', 'workspaces', 'copilot', 'notifications', 'profile'];

export type QuickActionKey = 'new-doc' | 'join-room' | 'schedule' | 'analytics';

export type WorkspaceStatus = 'Active' | 'Review' | 'Paused';

export interface Workspace {
  id: string;
  name: string;
  /** A short name for tiles too narrow for the full one. */
  short: string;
  members: number;
  docs: number;
  activity: number;
  status: WorkspaceStatus;
  icon: string;
  data: number[];
}

export const workspaces: Workspace[] = [
  { id: 'ds', name: 'Design System v3', short: 'Design System', members: 8, docs: 24, activity: 95, status: 'Active', icon: 'palette', data: [40, 55, 60, 58, 72, 80, 88, 90, 95] },
  { id: 'ux', name: 'UX Research Q4', short: 'UX Research', members: 5, docs: 12, activity: 78, status: 'Active', icon: 'psychology', data: [30, 40, 45, 50, 58, 65, 70, 75, 78] },
  { id: 'mk', name: 'Marketing Launch', short: 'Marketing', members: 12, docs: 36, activity: 88, status: 'Active', icon: 'campaign', data: [50, 60, 55, 65, 70, 75, 80, 85, 88] },
  { id: 'pr', name: 'Product Roadmap', short: 'Roadmap', members: 6, docs: 8, activity: 62, status: 'Review', icon: 'map', data: [40, 45, 50, 55, 52, 58, 60, 61, 62] },
  { id: 'qa', name: 'QA Testing Sprint', short: 'QA Sprint', members: 4, docs: 15, activity: 45, status: 'Paused', icon: 'bug_report', data: [60, 55, 50, 48, 46, 45, 44, 45, 45] },
];

export const teamActivity = [
  { user: 'Sara K.', action: 'updated Design System v3', time: '5m' },
  { user: 'James L.', action: 'commented on Sprint Review', time: '12m' },
  { user: 'Mia C.', action: 'completed UX Research', time: '28m' },
  { user: 'Alex R.', action: 'created new workspace', time: '1h' },
];

export const quickActions: { key: QuickActionKey; icon: string; label: string; desc: string }[] = [
  { key: 'new-doc', icon: 'edit_document', label: 'New doc', desc: 'Create a document' },
  { key: 'join-room', icon: 'groups', label: 'Join room', desc: 'Live session' },
  { key: 'schedule', icon: 'calendar_today', label: 'Schedule', desc: 'Plan a meeting' },
  { key: 'analytics', icon: 'analytics', label: 'Analytics', desc: 'View stats' },
];

export const mockResponses = [
  {
    text: "Based on the latest sprint metrics, your Design System v3 workspace is 87% complete. Sara's recent updates to the color token system align with WCAG 2.2 AA. I recommend prioritizing the component library review before the Friday deadline.",
    citations: [
      { source: 'Sprint Dashboard', snippet: 'Design System v3 progress: 87%...' },
      { source: "Sara's Notes", snippet: 'Color tokens updated...' },
    ],
  },
  {
    text: 'The UX Research Q4 findings show a 34% improvement in task completion rates after implementing the new navigation pattern. Three user personas were validated with statistically significant sample sizes.',
    citations: [{ source: 'Maze Results', snippet: 'Task completion: 89% (up from 55%)...' }],
  },
  {
    text: "Your team's collaboration efficiency has increased 22% this quarter. Key driver: async document reviews reduced meeting time by 5.2 hours/week. However, the Marketing Launch workspace shows declining engagement.",
    citations: [
      { source: 'Analytics', snippet: 'Async reviews: +22% efficiency...' },
      { source: 'Workspace Metrics', snippet: 'Marketing engagement: -12% WoW...' },
    ],
  },
];

export type AlertPriority = 'critical' | 'warning' | 'info';

export const alerts: { id: number; priority: AlertPriority; title: string; desc: string; detail: string; time: string }[] = [
  { id: 1, priority: 'critical', title: 'Design Review Overdue', desc: 'Design System v3 review is 2 days past deadline.', detail: 'Sara submitted 14 components for review. Typography scale and elevation tokens need sign-off before Monday dev handoff.', time: '10m ago' },
  { id: 2, priority: 'warning', title: 'Sprint Ending Tomorrow', desc: 'Current sprint closes at 5:00 PM. 3 items in progress.', detail: 'Remaining: UX Research presentation, Mobile wireframes, and API docs. Consider scope adjustments.', time: '32m ago' },
  { id: 3, priority: 'info', title: 'New Workspace Created', desc: 'Alex R. created "Q1 Planning 2026" workspace.', detail: 'Cross-functional team from Design, Engineering, and Product. Initial docs and templates set up.', time: '1h ago' },
  { id: 4, priority: 'info', title: 'Comment Thread Active', desc: 'James L. started discussion on nav patterns.', detail: '4 team members contributed. Key debate: bottom nav vs. sidebar for tablet.', time: '3h ago' },
  { id: 5, priority: 'info', title: 'UX Research Complete', desc: 'Mia C. finalized Q4 research with 24 participants.', detail: '78% prefer card-based workspace view. Accessibility scores improved by 22%.', time: '5h ago' },
];

export const suggestedPrompts = [
  { icon: 'bolt', label: 'Sprint status', prompt: 'What is the current sprint status?' },
  { icon: 'groups', label: 'Team activity', prompt: 'Summarize team activity this week' },
  { icon: 'topic', label: 'Design review', prompt: 'What needs design review?' },
  { icon: 'analytics', label: 'Metrics', prompt: 'Show collaboration metrics' },
];
