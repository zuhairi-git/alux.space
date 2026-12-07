import type { PromptBlueprint } from '../schema';

const prompt: PromptBlueprint = {
  id: 'agentic-autonomy-guardrails',
  category: 'Agentic UX',
  title: 'Human-in-the-Loop Autonomy & Reversibility Spec',
  summary: 'Defines confidence thresholds, inline source citations, confirmation gates, and undo choreography for multi-step AI agents.',
  modelFit: 'Any Frontier Reasoning Model',
  expectedArtifact: 'Agent UX State Machine + Trust & Audit UI Spec',
  variables: [
    { key: 'agentTask', defaultVal: 'Automated Sprint Triage & Stakeholder Nudges' },
    { key: 'riskTolerance', defaultVal: 'Zero unsanctioned external messages' },
  ],
  template: `Architect the human-in-the-loop interaction contract for an AI agent handling: {{agentTask}}.
Hard guardrail: {{riskTolerance}}.

Specify three progressive autonomy modes:
1. Suggest Mode (Read-only synthesis + cited sources)
2. Stage Mode (Drafts payload in preview drawer; requires 1-tap human approval)
3. Autopilot Mode (Bounded execution with 30-second Undo toast & immutable audit log)

Detail empty, low-confidence, partial-failure, and citation-mismatch UI states.`,
};

export default prompt;
