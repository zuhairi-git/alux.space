/**
 * Prompt Lab collection.
 *
 * To add a blueprint: create `<id>.ts` beside this file and add it to the list
 * below. Every `{{variable}}` in the template must be declared in `variables`.
 */
import type { PromptBlueprint } from '../schema';

import riceComplianceMatrix from './rice-compliance-matrix';
import semanticTokenArchitect from './semantic-token-architect';
import agenticAutonomyGuardrails from './agentic-autonomy-guardrails';
import dualOsMobileSpec from './dual-os-mobile-spec';
import adversarialResearchSparring from './adversarial-research-sparring';

export { PROMPT_CATEGORIES } from '../schema';

export const prompts: PromptBlueprint[] = [
  riceComplianceMatrix,
  semanticTokenArchitect,
  agenticAutonomyGuardrails,
  dualOsMobileSpec,
  adversarialResearchSparring,
];
