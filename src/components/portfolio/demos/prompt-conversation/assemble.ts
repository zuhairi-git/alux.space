import { RECOVERY_LINE, type PromptPart } from '@/content/portfolio/prompt-as-ux/demo';
import blueprint from '@/content/prompts/rice-compliance-matrix';

/**
 * The blueprint taken apart, and put together again without the missing parts.
 *
 * The pieces are cut from the lab's own text, so the two can never disagree.
 * If the blueprint is rewritten in a way this cannot follow, the build stops
 * here with a message, and not on the page with a broken prompt.
 */

export interface Segment {
  /** The part this text belongs to; `task` is always there. */
  part: PromptPart | 'task';
  text: string;
}

export type Values = { domain: string; constraint: string };

const pattern =
  /^(Act as .+?)( in \{\{domain\}\})( operating under \{\{constraint\}\})\.\n\n(Evaluate .+? below)( across [\s\S]+?)\n\n(Return:[\s\S]+)$/;

function takeApart() {
  const match = blueprint.template.match(pattern);
  if (!match) {
    throw new Error(
      `The prompt comparator can no longer take the "${blueprint.id}" blueprint apart. Update the pattern in demos/prompt-conversation/assemble.ts.`
    );
  }
  const [, role, context, limit, task, criteria, output] = match;
  return { role, context, limit, task, criteria, output };
}

const pieces = takeApart();

export const DEFAULT_VALUES: Values = {
  domain: blueprint.variables.find((variable) => variable.key === 'domain')?.defaultVal ?? '',
  constraint: blueprint.variables.find((variable) => variable.key === 'constraint')?.defaultVal ?? '',
};

export const BLUEPRINT_ID = blueprint.id;

/** The prompt with only the parts that are on. With the first four on, it is the blueprint. */
export function assemble(on: Record<PromptPart, boolean>, values: Values): Segment[] {
  const context = pieces.context.replace('{{domain}}', () => values.domain);
  const limit = pieces.limit.replace('{{constraint}}', () => values.constraint);

  const segments: Segment[] = [];
  if (on.role) segments.push({ part: 'role', text: pieces.role });
  // Without a role the sentence still needs a subject.
  else if (on.context || on.constraints) segments.push({ part: 'task', text: 'We are' });
  if (on.context) segments.push({ part: 'context', text: context });
  if (on.constraints) segments.push({ part: 'constraints', text: limit });
  if (segments.length > 0) segments.push({ part: 'task', text: '.\n\n' });

  segments.push({ part: 'task', text: pieces.task });
  segments.push(on.constraints ? { part: 'constraints', text: pieces.criteria } : { part: 'task', text: '.' });
  // The space between paragraphs stands alone, so that a marked part starts at its first word.
  const paragraph = (part: PromptPart, text: string) =>
    segments.push({ part: 'task', text: '\n\n' }, { part, text });
  if (on.output) paragraph('output', pieces.output);
  if (on.recovery) paragraph('recovery', RECOVERY_LINE);
  return segments;
}
