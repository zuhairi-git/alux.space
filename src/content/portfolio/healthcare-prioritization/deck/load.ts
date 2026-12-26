import type { DeckContent } from './types';

/** One language of the deck, fetched when an export is chosen. */
const loaders: Record<string, () => Promise<{ default: DeckContent }>> = {
  en: () => import('./en'),
  fi: () => import('./fi'),
  ar: () => import('./ar'),
};

export async function loadDeck(language: string): Promise<DeckContent> {
  const { default: deck } = await (loaders[language] ?? loaders.en)();
  return deck;
}
