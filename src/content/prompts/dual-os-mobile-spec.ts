import type { PromptBlueprint } from '../schema';

const prompt: PromptBlueprint = {
  id: 'dual-os-mobile-spec',
  category: 'UI Architecture',
  title: 'iOS 26 Liquid Glass vs. Android 16 M3 Expressive Translator',
  summary: 'Translates a single product user story into authentic platform-native navigation, surface physics, and sheet ergonomics.',
  modelFit: 'Gemini Pro / Claude Sonnet',
  expectedArtifact: 'Side-by-Side Platform Component & Motion Spec',
  variables: [
    {
      key: 'featureFlow',
      defaultVal: 'Real-Time Earnings Call AI Briefing & Price Alert Sheet',
    },
    { key: 'density', defaultVal: 'High-density institutional mobile' },
  ],
  template: `Translate "{{featureFlow}}" ({{density}}) into native dual-platform UI specifications:

1. iOS 26 Liquid Glass:
   - Collapsing Large Title -> frosted inline nav bar
   - Floating bottom capsule tab bar with specular lens highlight
   - Stacked modal sheet with parent scale-down (0.94) and spring detents

2. Android 16 Material 3 Expressive:
   - Tonal surface container hierarchy (lowest -> highest, zero muddy blur)
   - M3 Navigation Bar with 64x32 stadium indicator + contextual Extended FAB
   - Morphing corner radii on chip selection and spatial spring physics.`,
};

export default prompt;
