import type { Locale } from '../../../schema';
import ar from './ar';
import en from './en';
import fi from './fi';
import type { DeckContent } from './types';

/**
 * The deck in every language it is written in. Import this module on the
 * server only: a client component that imports it would send every language to
 * the browser. The exports load one language on demand through ./load.
 */
const decks: Partial<Record<Locale, DeckContent>> & { en: DeckContent } = { en, fi, ar };

export const DECK_PATH = '/portfolio/healthcare-prioritization/deck';

/** Languages the slides are written in. */
export const deckLocales = Object.keys(decks) as Locale[];

/** The deck in `locale`, or in English when it has not been translated. */
export function getDeck(locale: string): { deck: DeckContent; language: Locale; translated: boolean } {
  const match = (decks as Partial<Record<string, DeckContent>>)[locale];
  return match
    ? { deck: match, language: locale as Locale, translated: true }
    : { deck: en, language: 'en', translated: false };
}
