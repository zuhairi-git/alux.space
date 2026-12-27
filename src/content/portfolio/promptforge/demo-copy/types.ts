/**
 * What the PromptForge studio can be asked for, and the words it answers
 * with. The rules that turn a brief into a screen are in
 * src/components/portfolio/demos/promptforge-canvas; only text lives here.
 *
 * Braces mark a value the studio fills in: '{passed} of {total}'.
 */

export type Intent = 'briefing' | 'alert' | 'approval' | 'checkout';
export type Platform = 'ios' | 'android' | 'web';
export type Density = 'spacious' | 'compact';
export type Tone = 'neutral' | 'calm' | 'brief';
export type Guardrail = 'target' | 'contrast' | 'color' | 'confirm';
export type PresetId = 'earnings' | 'clinical' | 'agent';
export type CheckId = 'targetMinimum' | 'targetPlatform' | 'contrast' | 'color' | 'confirm';
export type ContrastPair = 'secondary' | 'source' | 'action';
export type OutputView = 'prompt' | 'tokens' | 'checks';

export interface IntentCopy {
  name: string;
  /** Words that select this intent. A star stands for any letters: 'pay*' also finds "payment". */
  keywords: string[];
  title: string;
  value: string;
  /** The status in a word, shown beside its icon. */
  status: string;
  change: string;
  messages: Record<Tone, string>;
  actions: Record<Tone, string>;
  choice: { label: string; options: { label: string; detail: string }[] };
  source: { label: string; detail: string };
  confirm: string;
  confirmAction: string;
  done: string;
}

export interface PromptForgeCopy {
  /** Says plainly that nothing here is generated. */
  rules: string;
  compose: string;
  presetsLabel: string;
  presets: Record<PresetId, { name: string; text: string }>;
  describe: {
    label: string;
    placeholder: string;
    empty: string;
    none: string;
    matched: string;
    overridden: string;
    /** How a word found in the text is quoted. */
    quote: string;
  };
  intentLabel: string;
  platformLabel: string;
  platforms: Record<
    Platform,
    { name: string; full: string; controls: string; layout: string; targetRule: string }
  >;
  densityLabel: string;
  densities: Record<Density, string>;
  toneLabel: string;
  tones: Record<Tone, string>;
  guardrailsLabel: string;
  guardrails: Record<Guardrail, { name: string; hint: string }>;
  seePreview: string;

  preview: string;
  sample: string;
  flowLabel: string;
  flow: { review: string; confirm: string; done: string };
  readout: { panel: string; control: string; smallest: string; gap: string };
  pixels: string;
  back: string;
  again: string;

  outputLabel: string;
  views: Record<OutputView, string>;
  copyView: Record<OutputView, string>;
  copied: string;
  copyFailed: string;
  /** Read out after a change. */
  result: string;

  states: { pass: string; fail: string; pending: string };
  checks: Record<CheckId, { name: string; rule: string; pass: string; fail: string }>;
  contrastPending: string;
  contrastPairs: Record<ContrastPair, string>;

  prompt: {
    task: string;
    request: string;
    platform: string;
    corners: string;
    density: string;
    spacing: string;
    tone: string;
    example: string;
    guardrails: string;
    rules: Record<Guardrail, string>;
    noRules: string;
    output: string;
    outputs: string[];
  };

  intents: Record<Intent, IntentCopy>;
}
