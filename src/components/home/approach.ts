import { ease, VANISH } from '@/design-system/space/camera';
import { along } from '@/design-system/space/place';
import type { Direction } from '@/design-system/space/walk';

/** Layout positions inside a stop, read once per size. */
const places = new WeakMap<HTMLElement, { x: number; y: number; width: number; height: number }>();

function placeOf(element: HTMLElement, pin: HTMLElement) {
  const known = places.get(element);
  if (known && known.width === pin.clientWidth && known.height === pin.clientHeight) return known;
  const place = { x: 0, y: 0, width: pin.clientWidth, height: pin.clientHeight };
  for (let node: HTMLElement | null = element; node && node !== pin; node = node.offsetParent as HTMLElement | null) {
    place.x += node.offsetLeft;
    place.y += node.offsetTop;
  }
  places.set(element, place);
  return place;
}

/**
 * Brings something along a straight line from a point on the horizon. At scale 1 it is
 * exactly where the stylesheet puts it.
 */
export function approach(
  element: HTMLElement | null,
  pin: HTMLElement,
  {
    scale,
    opacity = 1,
    look = 0,
    across = VANISH.x,
    direction = 1,
  }: {
    scale: number;
    opacity?: number;
    /** How far the view is tilted up. */
    look?: number;
    /** Where on the horizon it comes from, as a fraction of the screen from the side where lines begin. */
    across?: number;
    direction?: Direction;
  },
) {
  if (!element) return;
  const place = placeOf(element, pin);
  const from = direction === 1 ? across : 1 - across;
  element.style.transformOrigin = `${(place.width * from - place.x).toFixed(1)}px ${(place.height * (VANISH.y + look) - place.y).toFixed(1)}px`;
  element.style.transform = scale === 1 ? '' : `scale(${scale.toFixed(4)})`;
  element.style.opacity = opacity >= 1 ? '' : Math.max(0, opacity).toFixed(3);
  // Out of reach for the mouse, but never for the keyboard, search or screen readers.
  element.style.pointerEvents = opacity > 0.6 ? '' : 'none';
}

/**
 * One of several things that you meet one after another. It comes from far away, stays for a
 * while and passes you: `from` and `until` are the positions in between.
 */
export function pass(position: number, from: number, until: number) {
  const ahead = position < from ? (from - position) / 44 : position > until ? (until - position) / 40 : 0;
  return { scale: along(ahead, 0.86).scale, opacity: Math.min(1 - ease(0.08, 0.62, ahead), 1 - ease(0.02, 0.34, -ahead)) };
}

/** Keeps something at reading distance a little longer before it moves on. */
export function hold(ahead: number, rest = 0.16) {
  return Math.abs(ahead) < rest ? 0 : ahead - Math.sign(ahead) * rest * (1 - Math.min(1, (Math.abs(ahead) - rest) / (1 - rest)));
}
