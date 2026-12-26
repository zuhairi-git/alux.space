/**
 * Folds text for searching: lower case, without accents, soft hyphens or
 * joiners, so "tyonkulku" finds "Työnkulku". `at` maps each letter of the
 * folded text back to its place in the original.
 */
function foldWithMap(text: string): { folded: string; at: number[] } {
  let folded = '';
  const at: number[] = [];
  for (let index = 0; index < text.length; index++) {
    const letters = text[index]
      .normalize('NFD')
      .replace(/[\p{M}\u00AD\u200C\u200D]/gu, '')
      .toLowerCase();
    for (const letter of letters) {
      folded += letter;
      at.push(index);
    }
  }
  return { folded, at };
}

export const fold = (text: string) => foldWithMap(text).folded;

/** Splits text around the first place where the folded query stands in it. */
export function splitMatch(text: string, query: string): [before: string, match: string, after: string] | null {
  if (!query) return null;
  const { folded, at } = foldWithMap(text);
  const start = folded.indexOf(query);
  if (start < 0) return null;
  const from = at[start];
  const to = at[start + query.length - 1] + 1;
  return [text.slice(0, from), text.slice(from, to), text.slice(to)];
}
