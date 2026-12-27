import type { Intent, PromptForgeCopy } from '@/content/portfolio/promptforge/demo';
import type { Brief, Spec } from './spec';
import { GUARDRAILS, INTENTS } from './spec';

/** Puts values into a template: fill('{n} px', { n: '44' }). */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole);
}

/* ── Matching a description to an intent ──────────────────── */

export interface Match {
  intent: Intent;
  /** The words of the visitor's text that decided it, as they were written. */
  words: string[];
}

/** Lower case, without vowel marks, and with the spelling variants of Arabic letters folded together. */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي');
}

function pattern(keyword: string): RegExp {
  const escaped = normalize(keyword).replace(/[.+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escaped.replace(/\*/g, '.*')}$`);
}

/**
 * The intent whose keywords occur most in the text, or null when none do.
 * With equal counts the word that comes first decides.
 */
export function matchIntent(text: string, intents: PromptForgeCopy['intents']): Match | null {
  const words = text.match(/[\p{L}\p{M}\p{N}]+(?:[-’'][\p{L}\p{M}\p{N}]+)*/gu) ?? [];
  let best: (Match & { first: number }) | null = null;

  for (const intent of INTENTS) {
    const patterns = intents[intent].keywords.map(pattern);
    const found = words
      .map((word, index) => ({ word, index }))
      .filter(({ word }) => patterns.some((each) => each.test(normalize(word))));
    if (found.length === 0) continue;

    const unique = [...new Map(found.map(({ word }) => [normalize(word), word])).values()];
    const first = found[0].index;
    if (!best || unique.length > best.words.length || (unique.length === best.words.length && first < best.first)) {
      best = { intent, words: unique, first };
    }
  }
  return best && { intent: best.intent, words: best.words };
}

/** "a", "b" and "c". Each word is isolated, so "10-K" keeps its order inside a right-to-left sentence. */
export function listWords(words: string[], quote: string, locale: string): string {
  return new Intl.ListFormat(locale, { type: 'conjunction' }).format(
    words.map((word) => fill(quote, { word: `\u2068${word}\u2069` }))
  );
}

/* ── The prompt ───────────────────────────────────────────── */

/** Writes the brief out as a prompt, with the sizes the spec settled on. */
export function composePrompt(brief: Brief, spec: Spec, copy: PromptForgeCopy): string {
  const { prompt } = copy;
  const intent = copy.intents[spec.component];
  const platform = copy.platforms[spec.platform];
  const { sizes } = spec;
  const bullets = (lines: string[]) => lines.map((line) => `- ${line}`);

  const rules = GUARDRAILS.filter((id) => brief.guardrails[id]).map((id) =>
    fill(prompt.rules[id], { minimum: `${spec.platformTarget}`, action: intent.actions[spec.tone] })
  );
  const text = brief.text.trim();

  return [
    fill(prompt.task, { intent: intent.name }),
    ...(text ? [fill(prompt.request, { text })] : []),
    '',
    fill(prompt.platform, { platform: platform.full }),
    ...bullets([
      fill(prompt.corners, { radius: `${sizes.panelRadius}`, controls: platform.controls }),
      platform.layout,
    ]),
    '',
    fill(prompt.density, { density: copy.densities[spec.density] }),
    ...bullets([
      fill(prompt.spacing, {
        gap: `${sizes.gap}`,
        padding: `${sizes.padding}`,
        control: `${sizes.control}`,
      }),
    ]),
    '',
    fill(prompt.tone, { tone: copy.tones[spec.tone] }),
    ...bullets([fill(prompt.example, { message: intent.messages[spec.tone] })]),
    '',
    prompt.guardrails,
    ...bullets(rules.length > 0 ? rules : [prompt.noRules]),
    '',
    prompt.output,
    ...bullets(prompt.outputs),
  ].join('\n');
}
