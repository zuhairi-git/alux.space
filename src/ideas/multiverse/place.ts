import { edgesOf, type Pair } from './align';

export type Box = { x: number; y: number; width: number; height: number };
export type WordBox = { role: string; box: DOMRect };
export type Placed = { panel: Box; pairs: Pair[] };

const all = (root: Element, query: string) => Array.from(root.querySelectorAll<HTMLElement>(query));

/** Where the words of the look are on the screen right now, even halfway to somewhere else. */
export const wordBoxes = (frame: HTMLElement): WordBox[] =>
  all(frame, '.look .word').map((word) => ({ role: word.dataset.role ?? '', box: word.getBoundingClientRect() }));

/**
 * For every new word the old one that it takes over from: the one that is as far along, line by line
 * and from left to right. In another script the first word is somewhere else, and nothing has to cross.
 */
export function takeOver(from: WordBox[], to: WordBox[]): DOMRect[] {
  const inOrder = (words: WordBox[], role: string) =>
    words.filter((word) => word.role === role).sort((a, b) => {
      const drop = a.box.top - b.box.top;
      return Math.abs(drop) > a.box.height / 2 ? drop : a.box.left - b.box.left;
    });
  return to.map((word) => {
    const [old, now] = [inOrder(from, word.role), inOrder(to, word.role)];
    const along = now.length > 1 ? now.indexOf(word) / (now.length - 1) : 0;
    return (old[Math.round(along * (old.length - 1))] ?? word).box;
  });
}

/** Makes the text smaller until the plan holds it: words are longer in some languages. */
function fit(frame: HTMLElement) {
  const text = frame.querySelector<HTMLElement>('.plan-text');
  const panel = frame.querySelector<HTMLElement>('.plan-panel');
  if (!text || !panel) return;
  const tooBig = () =>
    text.scrollHeight > text.clientHeight + 1 || text.scrollWidth > text.clientWidth + 1 || panel.scrollHeight > panel.clientHeight + 1;
  let size = 1;
  frame.style.setProperty('--fit', '1');
  while (size > 0.6 && tooBig()) {
    size -= 0.04;
    frame.style.setProperty('--fit', size.toFixed(2));
  }
}

/** Reads the plan and puts both layers on it. What was measured from the left is placed from the left, in every script. */
export function place(frame: HTMLElement): Placed {
  fit(frame);
  const origin = frame.getBoundingClientRect();
  const boxes: Record<string, Box> = {};
  for (const part of all(frame, '[data-plan]')) {
    const { left, top, width, height } = part.getBoundingClientRect();
    boxes[part.dataset.plan ?? ''] = { x: left - origin.left, y: top - origin.top, width, height };
  }
  // The clock lies inside the picture, which cuts it off.
  boxes.clock.x -= boxes.picture.x;
  boxes.clock.y -= boxes.picture.y;
  for (const part of all(frame, '[data-part]')) {
    const { x, y, width, height } = boxes[part.dataset.part ?? ''];
    Object.assign(part.style, { left: `${x}px`, top: `${y}px`, width: `${width}px`, height: `${height}px` });
  }

  const planned = all(frame, '.plan-word').map((word) => {
    const box = word.getBoundingClientRect();
    return { word, box, base: (word.firstElementChild as Element).getBoundingClientRect().bottom };
  });
  all(frame, '.look .word').forEach((word, index) => {
    const { box } = planned[index];
    word.style.left = `${box.left - origin.left}px`;
    word.style.top = `${box.top - origin.top}px`;
  });
  return { panel: boxes.panel, pairs: placeBones(all(frame, '.bones .word'), planned, origin) };
}

/** Gives each word of the structure the width and the line of the same word of the look. */
function placeBones(words: HTMLElement[], planned: { word: HTMLElement; box: DOMRect; base: number }[], origin: DOMRect): Pair[] {
  for (const word of words) Object.assign(word.style, { letterSpacing: '', scale: '', translate: '', fontSize: '' });
  // One size for a whole text, so that only the space between letters differs from word to word.
  const sums: Record<string, [number, number]> = {};
  words.forEach((word, index) => {
    const sum = (sums[word.dataset.role ?? ''] ??= [0, 0]);
    sum[0] += planned[index].box.width;
    sum[1] += word.getBoundingClientRect().width;
  });
  const sizes = words.map((word) => {
    const [look, bones] = sums[word.dataset.role ?? ''];
    return (look / bones) * 0.9 * parseFloat(getComputedStyle(word).fontSize);
  });
  words.forEach((word, index) => (word.style.fontSize = `${sizes[index]}px`));
  const natural = words.map((word) => word.getBoundingClientRect().width);
  words.forEach((word, index) => {
    const width = planned[index].box.width;
    // Letters of a joined script must not come apart: there the word itself is stretched a little.
    // It grows from its middle, so the middle has to be right.
    if (getComputedStyle(word).direction === 'rtl') word.style.scale = `${width / natural[index]} 1`;
    else word.style.letterSpacing = `${(width - natural[index]) / (word.textContent?.length || 1)}px`;
  });
  return words.map((word, index) => {
    const { word: look, box, base } = planned[index];
    const middle = getComputedStyle(word).direction === 'rtl' ? (box.width - natural[index]) / 2 : 0;
    word.style.left = `${box.left - origin.left + middle}px`;
    word.style.top = '0px';
    const drop = (word.firstElementChild as Element).getBoundingClientRect().bottom - origin.top;
    word.style.top = `${base - origin.top - drop}px`;
    const left = box.left - origin.left;
    return { word, left, right: left + box.width, look: edgesOf(look, box.left), bones: edgesOf(word, box.left) };
  });
}
