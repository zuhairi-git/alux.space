import type { PromptBlueprint } from '../schema';

const prompt: PromptBlueprint = {
  id: 'semantic-token-architect',
  category: 'Design Systems',
  title: 'Multi-Theme Semantic Token & WCAG 2.2 Auditor',
  summary: 'Generates a 4-tier semantic CSS variable architecture across Light, Dark, and High-Chroma themes with guaranteed AA/AAA contrast.',
  modelFit: 'Claude Sonnet / Gemini Pro',
  expectedArtifact: 'tokens.css Specification + Contrast Verification Table',
  variables: [
    { key: 'brandHue', defaultVal: 'Indigo & Emerald' },
    { key: 'wcagTarget', defaultVal: 'WCAG 2.2 AA (4.5:1 text, 3:1 UI)' },
  ],
  template: `Design a zero-ternary semantic CSS custom-property token layer anchored on {{brandHue}} targeting {{wcagTarget}}.

Define four strict surface tiers:
- --surface-canvas (page ground)
- --surface-1 (quiet card container)
- --surface-2 (nested interactive control)
- --surface-floating (translucent omnibar / sheet)

For every surface tier, output exact foreground, muted-foreground, and border tokens with computed contrast ratios, plus RTL logical property rules.`,
};

export default prompt;
