/** The left and right edge of every letter of a word, from the left edge of the word. */
type Edges = [left: number, right: number][];

/** A word of the structure that lies on the same word of the look. */
export type Pair = { word: HTMLElement; left: number; right: number; look: Edges; bones: Edges };

export function edgesOf(word: HTMLElement, left: number): Edges {
  const text = word.lastChild;
  if (!text) return [];
  const range = document.createRange();
  return Array.from({ length: text.textContent?.length ?? 0 }, (_, index) => {
    range.setStart(text, index);
    range.setEnd(text, index + 1);
    const box = range.getBoundingClientRect();
    return [box.left - left, box.right - left];
  });
}

/**
 * The letters of two typefaces are never equally wide. Where the seam cuts a word, the structure's
 * word slides by a few pixels, so that both sides show the same letter there, cut at the same point.
 * At both ends of a word that is nothing, so it moves in and out without a jump.
 */
export function alignAt(pairs: Pair[], cut: number) {
  for (const { word, left, right, look, bones } of pairs) {
    let shift = 0;
    if (cut > left && cut < right) {
      const x = cut - left;
      const index = look.findIndex(([from, to]) => x >= from && x <= to && to > from);
      if (index >= 0 && bones[index]) {
        const share = (x - look[index][0]) / (look[index][1] - look[index][0]);
        shift = x - (bones[index][0] + share * (bones[index][1] - bones[index][0]));
      }
    }
    word.style.translate = shift ? `${shift.toFixed(2)}px` : '';
  }
}
