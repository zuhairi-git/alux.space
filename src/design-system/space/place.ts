import { VANISH, clamp } from './camera';

/** Where things stand when they are at reading distance, read from the layout once per size. */
const feet = new WeakMap<HTMLElement, { x: number; y: number; width: number; height: number }>();

function restOf(element: HTMLElement, pin: HTMLElement) {
  const known = feet.get(element);
  if (known && known.width === pin.clientWidth && known.height === pin.clientHeight) return known;
  let x = element.offsetWidth / 2;
  let y = element.offsetHeight;
  for (let node: HTMLElement | null = element; node && node !== pin; node = node.offsetParent as HTMLElement | null) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  const rest = { x, y, width: pin.clientWidth, height: pin.clientHeight };
  feet.set(element, rest);
  return rest;
}

/**
 * Stands an element on the ground at a distance. At scale 1 it is exactly where the
 * stylesheet puts it; further away its foot moves toward the horizon, nearer it slides
 * out past you. transform-origin must be the foot: "50% 100%".
 */
export function stand(element: HTMLElement | null, pin: HTMLElement | null, { scale, opacity = 1, turn = 0, aside = 0, order }: {
  scale: number; opacity?: number;
  /** Degrees around its own upright axis. */
  turn?: number;
  /** Extra pixels to the side, already at screen size. */
  aside?: number;
  order?: number;
}) {
  if (!element || !pin) return;
  const rest = restOf(element, pin);
  const x = (rest.width * VANISH.x - rest.x) * (1 - scale) + aside;
  const y = (rest.height * VANISH.y - rest.y) * (1 - scale);
  element.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})${turn ? ` rotateY(${turn.toFixed(2)}deg)` : ""}`;
  element.style.opacity = opacity >= 1 ? '' : Math.max(0, opacity).toFixed(3);
  // Out of reach for the mouse, but never for the keyboard, search or screen readers.
  element.style.pointerEvents = opacity > 0.6 ? '' : 'none';
  if (order !== undefined) element.style.zIndex = String(order);
}

/**
 * One of several things along a path. `ahead` counts steps: 0 is at reading distance,
 * 1 is the next one, -1 has been passed.
 */
export function along(ahead: number, spacing = 0.8) {
  const scale = 1 / Math.max(0.2, 1 + spacing * ahead);
  return {
    scale, opacity: ahead < 0 ? 1 - clamp((-ahead - 0.06) / 0.4) : 1 - clamp((ahead - 3.2) / 0.8),
    order: 100 - Math.round(ahead * 10),
  };
}

export function clearPlace(...elements: (HTMLElement | null)[]) {
  for (const element of elements) {
    if (!element) continue;
    for (const property of ['transform', 'opacity', 'pointer-events', 'z-index', 'visibility']) element.style.removeProperty(property);
  }
}
