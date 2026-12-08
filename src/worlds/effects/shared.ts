/**
 * Helpers shared by the ambient world effects: a DPR-capped canvas that tracks
 * the viewport, a frame loop that caps its rate and pauses when the tab is
 * hidden, and token reads so effects take their colours from the stylesheet.
 */

export function cssVar(name: string, element: Element = document.documentElement): string {
  return getComputedStyle(element).getPropertyValue(name).trim();
}

/** Parse any CSS colour the browser understands into [r, g, b]. */
export function toRgb(color: string): [number, number, number] {
  const probe = document.createElement('canvas').getContext('2d');
  if (!probe) return [255, 255, 255];
  probe.fillStyle = '#000';
  probe.fillStyle = color || '#fff';
  const value = probe.fillStyle as string;
  if (value.startsWith('#')) {
    const hex = value.slice(1);
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  }
  const match = value.match(/\d+(\.\d+)?/g);
  return match ? [Number(match[0]), Number(match[1]), Number(match[2])] : [255, 255, 255];
}

export const rgba = ([r, g, b]: [number, number, number], alpha: number) => `rgba(${r},${g},${b},${alpha})`;

export interface ViewportCanvas {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
  dispose: () => void;
}

export function createViewportCanvas(host: HTMLElement, { maxDpr = 1.5, onResize }: { maxDpr?: number; onResize?: () => void } = {}): ViewportCanvas | null {
  const canvas = document.createElement('canvas');
  canvas.className = 'world-atmosphere__canvas';
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  host.appendChild(canvas);

  const surface: ViewportCanvas = { canvas, ctx, width: 0, height: 0, dpr: 1, dispose: () => {} };

  const resize = (notify = true) => {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    surface.width = window.innerWidth;
    surface.height = window.innerHeight;
    surface.dpr = dpr;
    canvas.width = Math.round(surface.width * dpr);
    canvas.height = Math.round(surface.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (notify) onResize?.();
  };
  // The first sizing must not call back: the caller is still constructing.
  resize(false);

  let pending = 0;
  const onWindowResize = () => {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => resize());
  };
  window.addEventListener('resize', onWindowResize, { passive: true });

  surface.dispose = () => {
    cancelAnimationFrame(pending);
    window.removeEventListener('resize', onWindowResize);
    canvas.remove();
  };
  return surface;
}

/**
 * requestAnimationFrame loop capped at `fps`, paused while the document is
 * hidden (no work in background tabs). `step` receives elapsed ms since the
 * previous drawn frame (clamped, so a resumed tab does not jump).
 */
export function createFrameLoop(step: (deltaMs: number, now: number) => void, fps = 30) {
  const frameMs = 1000 / fps;
  let raf = 0;
  let last = 0;
  let running = false;

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    if (now - last < frameMs - 1) return;
    const delta = Math.min(now - (last || now), 100);
    last = now;
    step(delta, now);
  };

  const start = () => {
    if (running || document.hidden) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);

  return {
    start,
    stop,
    dispose: () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
