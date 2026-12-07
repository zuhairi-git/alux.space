import type { PromptBlueprint } from '../schema';

const prompt: PromptBlueprint = {
  id: 'adversarial-research-sparring',
  category: 'UX Research',
  title: 'Adversarial Product Thesis & Blind-Spot Interrogator',
  summary: 'Uses AI as a rigorous intellectual adversary to stress-test product hypotheses, usability assumptions, and adoption risks.',
  modelFit: 'Claude Opus / o3 / Gemini Pro',
  expectedArtifact: 'Pre-Mortem Risk Brief + Falsifiable Usability Protocol',
  variables: [
    {
      key: 'hypothesis',
      defaultVal: 'Adding an AI Copilot sidebar will cut analyst research time by 40%',
    },
    { key: 'persona', defaultVal: 'Skeptical Senior Portfolio Manager' },
  ],
  template: `Do NOT agree with my hypothesis: "{{hypothesis}}".

Adopt the perspective of a {{persona}} under intense time pressure.
1. Identify the top 4 failure modes where this feature creates cognitive overhead or distrust.
2. Steel-man a non-AI workflow improvement that could achieve 80% of the value at 20% of the complexity.
3. Propose 3 falsifiable usability test tasks that would prove or disprove genuine user trust within 10 minutes.`,
};

export default prompt;
