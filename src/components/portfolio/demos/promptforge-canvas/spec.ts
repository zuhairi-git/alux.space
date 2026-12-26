import type {
  Density,
  Guardrail,
  Intent,
  Platform,
  PresetId,
  Tone,
} from '@/content/portfolio/promptforge/demo';

/**
 * The rules of the studio: a brief goes in, one specification comes out.
 *
 * buildSpec is a pure function, and everything on the right-hand side (the
 * preview, the prompt, the token JSON, the audit) reads its result. Nothing
 * there keeps a second copy of a value, so the views cannot disagree.
 */

export interface Brief {
  text: string;
  intent: Intent;
  platform: Platform;
  density: Density;
  tone: Tone;
  guardrails: Record<Guardrail, boolean>;
}

export interface Spec {
  component: Intent;
  platform: Platform;
  density: Density;
  tone: Tone;
  layout: {
    actions: 'floating-bottom' | 'docked-bottom' | 'header-end';
    title: 'center' | 'start';
  };
  /** Colours, as the tokens they come from. */
  colors: {
    surface: string;
    border: string;
    accent: string;
    onAccent: string;
    textSecondary: string;
    sourceText: string;
    sourceSurface: string;
  };
  /** Lengths, in pixels. */
  sizes: {
    panelRadius: number;
    controlRadius: number;
    gap: number;
    padding: number;
    /** Height of buttons and choices. */
    control: number;
    /** Height of the smallest thing that can be pressed. */
    smallest: number;
  };
  /** The smallest target the platform's own guideline asks for. */
  platformTarget: number;
  /** How the status can be recognised. */
  statusCues: ('color' | 'icon' | 'text')[];
  /** Every sample action is one that cannot be taken back. */
  action: { reversible: boolean; confirm: boolean };
}

const ON: Record<Guardrail, boolean> = { target: true, contrast: true, color: true, confirm: true };

export const PRESETS: { id: PresetId; brief: Omit<Brief, 'text'> }[] = [
  {
    id: 'earnings',
    brief: { intent: 'briefing', platform: 'ios', density: 'spacious', tone: 'neutral', guardrails: ON },
  },
  {
    id: 'clinical',
    brief: { intent: 'alert', platform: 'android', density: 'spacious', tone: 'brief', guardrails: ON },
  },
  {
    id: 'agent',
    brief: { intent: 'approval', platform: 'web', density: 'compact', tone: 'neutral', guardrails: ON },
  },
];

export const INTENTS: Intent[] = ['briefing', 'alert', 'approval', 'checkout'];
export const PLATFORMS: Platform[] = ['ios', 'android', 'web'];
export const DENSITIES: Density[] = ['spacious', 'compact'];
export const TONES: Tone[] = ['neutral', 'calm', 'brief'];
export const GUARDRAILS: Guardrail[] = ['target', 'contrast', 'color', 'confirm'];

const PLATFORM_RULES: Record<
  Platform,
  Pick<Spec, 'layout' | 'platformTarget'> & { surface: string; panelRadius: number; controlRadius: number }
> = {
  ios: {
    layout: { actions: 'floating-bottom', title: 'center' },
    surface: 'var(--surface-floating)',
    panelRadius: 24,
    controlRadius: 999,
    platformTarget: 44,
  },
  android: {
    layout: { actions: 'docked-bottom', title: 'start' },
    surface: 'var(--surface-1)',
    panelRadius: 28,
    controlRadius: 16,
    platformTarget: 48,
  },
  web: {
    layout: { actions: 'header-end', title: 'start' },
    surface: 'var(--surface-1)',
    panelRadius: 16,
    controlRadius: 8,
    platformTarget: 44,
  },
};

const DENSITY_RULES: Record<Density, Pick<Spec['sizes'], 'gap' | 'padding' | 'control' | 'smallest'>> = {
  spacious: { gap: 16, padding: 24, control: 48, smallest: 32 },
  compact: { gap: 8, padding: 14, control: 36, smallest: 20 },
};

/** Without the contrast rule a brief gets what so many mock-ups have: pale grey text and pale accents. */
const faded = (token: string) => `color-mix(in srgb, var(${token}) 55%, var(--surface-1))`;

export function buildSpec({ intent, platform, density, tone, guardrails }: Omit<Brief, 'text'>): Spec {
  const shape = PLATFORM_RULES[platform];
  const room = DENSITY_RULES[density];
  // Guardrails win over the other choices: a compact screen still gets full-size targets.
  const atLeast = (size: number) => (guardrails.target ? Math.max(size, shape.platformTarget) : size);

  return {
    component: intent,
    platform,
    density,
    tone,
    layout: shape.layout,
    colors: {
      surface: shape.surface,
      border: 'var(--border-strong)',
      accent: 'var(--project-accent)',
      onAccent: 'var(--project-accent-contrast)',
      textSecondary: guardrails.contrast ? 'var(--muted-foreground)' : faded('--muted-foreground'),
      sourceText: guardrails.contrast ? 'var(--foreground)' : faded('--project-accent'),
      sourceSurface: 'color-mix(in srgb, var(--project-accent) 10%, var(--surface-1))',
    },
    sizes: {
      panelRadius: shape.panelRadius,
      controlRadius: shape.controlRadius,
      gap: room.gap,
      padding: room.padding,
      control: atLeast(room.control),
      smallest: atLeast(room.smallest),
    },
    platformTarget: shape.platformTarget,
    statusCues: guardrails.color ? ['color', 'icon', 'text'] : ['color'],
    action: { reversible: false, confirm: guardrails.confirm },
  };
}

/** The specification as a design-token document. */
export function tokenJson(spec: Spec): string {
  const px = (value: number) => `${value}px`;
  const { colors, sizes } = spec;
  return JSON.stringify(
    {
      component: spec.component,
      platformTarget: spec.platform,
      density: spec.density,
      tokens: {
        surface: colors.surface,
        border: colors.border,
        accent: colors.accent,
        onAccent: colors.onAccent,
        textSecondary: colors.textSecondary,
        sourceText: colors.sourceText,
        sourceSurface: colors.sourceSurface,
        radius: px(sizes.panelRadius),
        controlRadius: px(sizes.controlRadius),
        gap: px(sizes.gap),
        padding: px(sizes.padding),
        controlHeight: px(sizes.control),
        smallestTarget: px(sizes.smallest),
        numericFont: 'var(--font-mono)',
      },
      layout: spec.layout,
      status: { cues: spec.statusCues },
      action: spec.action,
    },
    null,
    2
  );
}
