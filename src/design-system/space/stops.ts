/** One stop on the page, and the scroll position a link to it lands on. */
export type PathStop = { id: string; name: string; at: number };

/** Every page marks its stops with an id and a name in data-marker. */
export function readStops(): PathStop[] {
  const end = document.documentElement.scrollHeight - window.innerHeight;
  const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return Array.from(document.querySelectorAll<HTMLElement>('main [id][data-marker]'), (element) => {
    const top = element.getBoundingClientRect().top + window.scrollY;
    // Stops hold the screen while you walk through them. Their scroll margin says where to read them.
    const at = top - header - (parseFloat(getComputedStyle(element).scrollMarginTop) || 0);
    return { id: element.id, name: element.dataset.marker!, at: Math.max(0, Math.min(end, at)) };
  });
}

/** Where you are between the stops: 0 at the first, 1 at the second, 1.5 halfway to the third. */
export function pathPosition(stops: readonly PathStop[], scroll = window.scrollY) {
  const next = stops.findIndex(({ at }) => at > scroll);
  if (next === 0) return 0;
  if (next < 0) return stops.length - 1;
  const from = stops[next - 1].at;
  return next - 1 + (scroll - from) / (stops[next].at - from);
}

/** The stop you are at. The next one takes over when it is about a third of a screen away. */
export function currentStop(stops: readonly PathStop[], scroll = window.scrollY) {
  return Math.max(0, stops.findLastIndex(({ at }) => at <= scroll + window.innerHeight * 0.34));
}

/**
 * Tells the header what lies under it, for the air that thickens there: data-at-wall while it
 * is a wall, data-walking while a walk holds the screen and nothing passes under the header.
 */
export function markGround(root = document.documentElement) {
  const header = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  const under = Array.from(document.querySelectorAll<HTMLElement>('main [id][data-marker]')).findLast((element) => {
    // A stop that begins behind another one says so with its scroll margin.
    const behind = Math.min(0, header + (parseFloat(getComputedStyle(element).scrollMarginTop) || 0));
    return element.getBoundingClientRect().top - behind <= header / 2;
  });
  const walking = !!under?.closest('.walk') && getComputedStyle(under).position === 'absolute';
  root.toggleAttribute('data-walking', walking);
  root.toggleAttribute('data-at-wall', !walking && under?.dataset.indoors !== undefined);
}
