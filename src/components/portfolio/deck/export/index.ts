import { loadDeck } from '@/content/portfolio/healthcare-prioritization/deck/load';
import { isRtl } from '@/i18n';
import { stripMarks } from '@/utils/marked';
import { readPalette, type Palette } from './palette';

export type ExportFormat = 'pptx' | 'docx';

/** What a file needs besides the slides. */
export interface ExportOptions {
  language: string;
  rtl: boolean;
  colors: Palette;
}

/** Texts can hold soft hyphens for the screen; a file is better without. */
const unhyphenated = (text: string) => text.replaceAll('\u00AD', '');

/** A text without its ==marks==, for the places of a file that hold only letters. */
export const plain = (text: string) => unhyphenated(stripMarks(text));

/** A text cut at its ==marks==, so that a file can highlight the same words as the slide. */
export const pieces = (text: string) =>
  unhyphenated(text)
    .split(/==(.+?)==/)
    .map((piece, index) => ({ text: piece, marked: index % 2 === 1 }))
    .filter((piece) => piece.text !== '');

// Each library is a chunk of its own, fetched when its format is chosen.
const builders = {
  pptx: () => import('./pptx').then((module) => module.buildPptx),
  docx: () => import('./docx').then((module) => module.buildDocx),
};

export async function exportDeck(format: ExportFormat, language: string, root: HTMLElement) {
  const colors = readPalette(root);
  const [deck, build] = await Promise.all([loadDeck(language), builders[format]()]);
  const file = await build(deck, { language, rtl: isRtl(language), colors });
  const suffix = language === 'en' ? '' : `-${language}`;
  download(file, `healthcare-prioritization-deck${suffix}.${format}`);
}

function download(file: Blob, name: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = name;
  link.click();
  // Kept a while: some browsers start reading the file after the click.
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

/** Opens the print window. The light colours are set by the beforeprint event. */
export async function printDeck() {
  if (document.fullscreenElement) await document.exitFullscreen();
  window.print();
}
