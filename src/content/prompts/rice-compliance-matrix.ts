import type { PromptBlueprint } from '../schema';

const prompt: PromptBlueprint = {
  id: 'rice-compliance-matrix',
  category: 'Product Strategy',
  title: 'Regulated SaaS Backlog Trade-Off Synthesizer',
  summary: 'Evaluates competing feature requests against clinical/enterprise compliance risk, tech debt reduction, and ARR impact.',
  modelFit: 'Claude Opus / Gemini Pro / o3',
  expectedArtifact: 'Ranked Decision Matrix + Executive Alignment Memo',
  variables: [
    { key: 'domain', defaultVal: 'Healthcare SaaS' },
    { key: 'constraint', defaultVal: 'EU MDR & GDPR audit in 8 weeks' },
  ],
  template: `Act as a Principal Product Owner in {{domain}} operating under {{constraint}}.

Evaluate the backlog candidates below across four weighted dimensions:
1. Regulatory & Patient/User Safety Risk (35%)
2. Core Workflow Friction Reduction (25%)
3. Architectural Debt Paydown (20%)
4. Net Retention / ARR Expansion (20%)

Return:
- A ranked decision matrix with explicit trade-offs
- Stakeholder objection-handling talking points for Sales vs. Engineering
- Clear "What We Are Saying NO To This Quarter" rationale.`,
};

export default prompt;
