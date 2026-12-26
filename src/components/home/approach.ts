import { boardOn, ease, VANISH, type Camera } from '@/design-system/space/camera';
import { along } from '@/design-system/space/place';
import type { Direction } from '@/design-system/space/walk';
import type { JettyEdge } from '@/scenery/doors';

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

/** How far away the picture of the jetty is (scenery/drawn, and the pictures of the painted world). */
const JETTY = 8;

/**
 * Stands a post at the side of the jetty, wherever the camera is. `scale` says how near it is:
 * at 1 its foot is at `foot`, in heights of the screen below the horizon. Further away it comes
 * closer to the horizon, always on the line of the jetty's edge.
 */
export function plant(
  post: HTMLElement | null,
  pin: HTMLElement,
  { scale, foot, opacity, camera, jetty, direction }: { scale: number; foot: number; opacity: number; camera: Camera; jetty: JettyEdge; direction: Direction },
) {
  if (!post) return;
  const { clientWidth: width, clientHeight: height } = pin;
  const { unit, middle } = boardOn(width, height);
  const size = (unit * (JETTY - jetty.at)) / (JETTY - camera.z);
  const { near: [nearX, nearY], far: [farX, farY] } = jetty;
  const down = foot * scale * height;
  const across = nearX + ((580 + down / size - nearY) * (farX - nearX)) / (farY - nearY);
  const x = width / 2 + (across - middle) * size * direction;
  const y = height * (VANISH.y + (camera.tilt ?? 0)) + down;
  // The box of a post stands in the middle of the lower edge of the screen until it gets its place.
  post.style.transform = `translate3d(${(x - width / 2).toFixed(1)}px, ${(y - height).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
  post.style.opacity = opacity >= 1 ? '' : Math.max(0, opacity).toFixed(3);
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
