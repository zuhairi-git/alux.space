import type { ColorGroup } from './semantic-colors';

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

/** The eleven steps of one hue, --color-<hue>-50 to --color-<hue>-950. */
function ramp(group: string, hue: string, notes: Partial<Record<(typeof STEPS)[number], string>> = {}): ColorGroup {
  return {
    group,
    tokens: STEPS.map((step) => ({ name: `--color-${hue}-${step}`, label: String(step), description: notes[step] })),
  };
}

/** Fixed colours. Use them only where no semantic token covers the case. */
export const rawPaletteGroups: ColorGroup[] = [
  ramp('Blues', 'blue'),
  ramp('Emeralds — dark theme primary', 'emerald', { 400: 'dark primary' }),
  ramp('Violets — colorful theme primary', 'violet', { 50: 'palest lavender', 400: 'colorful primary', 950: 'deepest' }),
  ramp('Indigos — light theme primary', 'indigo', { 600: 'light primary', 700: 'light hover' }),
  ramp('Purples', 'purple'),
  ramp('Pinks', 'pink'),
  ramp('Fuchsias', 'fuchsia'),
  ramp('Grays', 'gray'),
  ramp('Ember', 'ember'),
  ramp('Golds', 'gold', { 500: 'metallic gold' }),
  {
    group: 'Accents',
    tokens: [
      { name: '--color-cyan-500', label: 'Cyan 500' },
      { name: '--color-cyan-400', label: 'Cyan 400' },
      { name: '--color-magenta', label: 'Magenta' },
      { name: '--color-yellow-500', label: 'Yellow 500' },
      { name: '--color-orange-500', label: 'Orange 500' },
      { name: '--color-cobalt-700', label: 'Cobalt 700' },
    ],
  },
];
