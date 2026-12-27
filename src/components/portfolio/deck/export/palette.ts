import { enterLightScope } from './light-scope';

/** Where each colour of a file comes from. */
const TOKENS = {
  ink: '--foreground',
  muted: '--muted-foreground',
  rule: '--border-strong',
  mark: '--mark',
  onMark: '--mark-ink',
} as const;

/** Colours as RRGGBB, the form Office files use. */
export type Palette = Record<keyof typeof TOKENS | 'paper', string>;

const toHex = (channels: Iterable<number>) =>
  Array.from(channels, (channel) => channel.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 6);

/**
 * The deck's light colours, read from the design tokens. Each is painted on
 * the paper colour first, because Office files cannot hold a half-transparent
 * colour the way CSS can.
 */
export function readPalette(root: HTMLElement): Palette {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No canvas to read colours with');

  const probe = document.createElement('span');
  // Reduced motion gives every element a very short transition (globals.css).
  // In the middle of one, each colour would read as the one before it.
  probe.style.setProperty('transition', 'none', 'important');
  const leave = enterLightScope();
  root.append(probe);
  try {
    const resolve = (token: string) => {
      probe.style.color = `var(${token})`;
      return getComputedStyle(probe).color;
    };
    const paper = resolve('--surface-1');
    const mix = (...layers: string[]) => {
      context.clearRect(0, 0, 1, 1);
      for (const layer of layers) {
        context.fillStyle = layer;
        context.fillRect(0, 0, 1, 1);
      }
      return toHex(context.getImageData(0, 0, 1, 1).data);
    };
    const entries = Object.entries(TOKENS).map(([name, token]) => [name, mix(paper, resolve(token))]);
    return { ...Object.fromEntries(entries), paper: mix(paper) } as Palette;
  } finally {
    probe.remove();
    leave();
  }
}
