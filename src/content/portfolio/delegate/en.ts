import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Delegate: ==Agentic AI== Workflows',
  subtitle:
    'Designing calibrated trust, progressive autonomy, and human intervention for multi-step AI agents.',
  roles: ['Agentic UX', 'Human-in-the-Loop', 'AI Governance'],
  facts: [
    { icon: 'smart_toy', label: 'Domain', value: 'Agentic AI UX & Governance' },
    { icon: 'groups', label: 'Role', value: 'Product Strategist & Lead UX' },
    { icon: 'architecture', label: 'Deliverable', value: 'Autonomy Framework & Simulator' },
    { icon: 'verified', label: 'Core Principle', value: 'Reversible Autonomy by Default' },
  ],
  actions: {
    prototype: 'Try the simulator',
  },
  chapters: [
    {
      key: 'trust',
      title: 'The Trust Calibration Problem',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Autonomous AI agents can now execute multi-step workflows across tools—yet most agent interfaces force an all-or-nothing choice between ==blind trust and exhausting micromanagement.==',
            'Delegate establishes an interaction architecture for calibrated human-in-the-loop control.',
          ],
        },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'visibility_off',
              title: 'Over-Trust Trap',
              text: 'Opaque "magic" buttons hide hallucinations until an external stakeholder receives wrong data.',
            },
            {
              icon: 'notification_important',
              title: 'Under-Trust Trap',
              text: 'Constant confirmation popups create approval fatigue, negating automation speed.',
            },
            {
              icon: 'tune',
              title: 'Calibrated Middle',
              text: 'Progressive autonomy tiers tied to action reversibility and model confidence.',
            },
          ],
        },
      ],
    },
    {
      key: 'levels',
      title: 'Three Levels of Autonomy',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The calibrated middle is not one setting but three. Each level says in advance what the agent may do, what the human sees and controls, and how confident the model has to be before it acts.',
          ],
        },
        {
          type: 'matrix',
          caption: 'What each level means',
          columns: ['Level', 'What the agent does', 'What the human sees and controls', 'Confidence floor'],
          rows: [
            {
              header: 'Suggest Mode: Read-Only Synthesis',
              cells: [
                'Scans sprint threads, pull requests, and Figma comments to surface blockers with inline source links. Mutates zero external state.',
                'User chooses whether to promote any insight into a task or ignore it.',
                '≥ 60% Model Confidence',
              ],
            },
            {
              header: 'Stage & Approve: Staged Human Gate (Recommended Default)',
              cells: [
                'Drafts follow-up nudges, Jira ticket updates, and meeting agendas inside a side-by-side preview drawer—awaiting 1-tap human approval.',
                'Edit payload inline, approve single actions, or reject with reason to tune future runs.',
                '≥ 82% Model Confidence',
              ],
              marked: true,
            },
            {
              header: 'Bounded Autopilot + 30s Undo',
              cells: [
                'Executes routine low-risk hygiene (tagging, status sync, digest posting) within strict policy guardrails and displays a 30-second Undo banner.',
                'Instant 1-click Rollback, global Pause Agent kill-switch, and immutable trace log.',
                '≥ 94% Confidence + Whitelisted Scope',
              ],
            },
          ],
          note: 'The percentages are thresholds set by the design, not measurements.',
        },
      ],
    },
    {
      key: 'simulator',
      title: 'Interactive Autonomy Dial Simulator',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'One agent, one task: it follows up on a sprint that is held up in design review. One step only reads, most can be undone, and one cannot.',
          ],
        },
        {
          type: 'demo',
          id: 'delegate-control-center',
          title: 'Follow up on a stuck sprint',
          intro:
            'Choose a level and play the run one step at a time. Approve, reject, undo or pause, and see what it does to the steps that are left.',
        },
      ],
    },
    {
      key: 'consequences',
      title: 'Where the Agent Stops',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The same step has a different consequence at each level. Two things decide it: whether the action can be reversed, and how confident the model is.',
          ],
        },
        {
          type: 'matrix',
          caption: 'One step, three levels',
          columns: ['The step', 'Suggest Mode', 'Stage & Approve', 'Bounded Autopilot'],
          rows: [
            {
              header: 'Read threads, pull requests and comments',
              cells: ['Runs by itself', 'Runs by itself', 'Runs by itself'],
            },
            {
              header: 'Tag, sync a status or post a digest',
              cells: ['Suggests it', 'Shows it and waits', 'Runs by itself, with an undo'],
            },
            {
              header: 'The same, but confidence is below 94%',
              cells: [
                'Suggests it',
                'Shows it and waits',
                'Drops to Stage Mode and asks a targeted question',
              ],
            },
            {
              header: 'Send a message to a person',
              cells: ['Suggests it', 'Shows it and waits', 'Shows it and waits'],
            },
          ],
          note: 'The last row is a rule of the simulator. A sent message cannot be taken back, so no level sends one alone. It follows from the core principle: reversible autonomy by default.',
        },
      ],
    },
    {
      key: 'audit-trail',
      title: 'The Audit Trail',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Every level writes to the same log. An entry says what the agent did, what it rests on, and what it is waiting for, so the run can be read afterwards by someone who was not there.',
          ],
        },
        {
          type: 'code',
          language: 'Audit Trail',
          code: `[09:14:02] Synthesized 3 design review bottlenecks from #ds-v3 (4 citations attached).
[09:14:19] Staged Slack reminder to @mia-chen with diff preview · Waiting for human sign-off.
[09:15:00] Auto-archived 6 resolved review threads · Reversible until 09:15:30.
[INTERVENTION] Execution paused safely at step 2/3. State preserved — awaiting user constraint update.`,
          caption: 'Sample entries: one from each level, and one from a run that a person paused.',
        },
      ],
    },
    {
      key: 'laws',
      title: 'Five Laws of Agentic UX',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['The levels, the pause and the log rest on five rules, listed in the order a run meets them.'],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Intent Preview Before Mutation',
              meta: 'Before a change',
              text: 'Any external write action (sending messages, modifying records, merging changes) must expose a human-readable diff before execution unless explicitly promoted to bounded autopilot.',
            },
            {
              title: 'Plain-Language Live Telemetry',
              meta: 'While the agent works',
              text: 'Replace cryptic spinner loops with structured step logs showing what the agent read, what it ruled out, and why.',
            },
            {
              title: 'Scoped Pause & Redirect (Never Just "Cancel")',
              meta: 'When a person steps in',
              text: 'Let users pause an agent mid-run, inject a clarifying constraint, and ==resume without losing completed research steps.==',
            },
            {
              title: 'Honest Uncertainty Escalation',
              meta: 'When the agent is unsure',
              text: 'When confidence drops below threshold, the agent must proactively downgrade itself from Autopilot to Stage Mode and ask a targeted question.',
            },
            {
              title: 'Immutable Post-Run Audit & One-Click Undo',
              meta: 'After the run',
              text: 'Every autonomous action carries a time-stamped receipt, source citations, and a deterministic rollback window.',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
