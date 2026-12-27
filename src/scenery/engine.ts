import type { ResolvedAppearance, WorldId } from '@/worlds/types';
import { createSuns } from './suns';

/**
 * Draws the worlds. Each world is a shader (src/scenery/shaders): code that works out every
 * point of the view, so there are no pictures to download and it is sharp at any size.
 *
 * One hidden canvas does all the drawing and hands each view its result. So four openings side
 * by side cost one graphics context, and a view is an ordinary canvas that can be anywhere.
 * What a view shows is a `Look`; the colours come from the world's tokens in scenes.css.
 */
export type Look = {
  /** The middle of what the scene is about, as fractions of the view. */
  heart: readonly [x: number, y: number];
  /** How far it reaches from there, as a fraction of the view's height. */
  reach: number;
  /** The horizon, as a fraction of the view's height. */
  horizon: number;
  /** Which part of the story: 0 at the door, 1 at the end of the walk. */
  story: number;
  /** How far you have walked. */
  walk?: number;
  /** 1: only the open landscape. */
  open?: number;
  /** How much the drawing steps back where words stand, 0 to 1. */
  calm?: number;
  /** 1: words stand along the bottom too. */
  foot?: number;
};

export type View = {
  canvas: HTMLCanvasElement;
  world: WorldId;
  appearance: ResolvedAppearance;
  look: (width: number, height: number) => Look;
  /** Milliseconds between two drawings when nothing but time passes. 0: only when asked. */
  every: number;
  /** The most points it is drawn with. */
  points: number;
};

const shaders: Record<WorldId, () => Promise<string>> = {
  original: () => import('./shaders/original').then((file) => file.original),
  nebula: () => import('./shaders/nebula').then((file) => file.nebula),
  multiverse: () => import('./shaders/multiverse').then((file) => file.multiverse),
  trisolaris: () => import('./shaders/trisolaris').then((file) => file.trisolaris),
};

/* ── The one that draws ────────────────────────────────── */

type Program = { program: WebGLProgram; at: (name: string) => WebGLUniformLocation | null };
type Stage = { canvas: HTMLCanvasElement; gl: WebGL2RenderingContext };

let stage: Stage | null | undefined;
const programs = new Map<WorldId, Program>();
const coming = new Map<WorldId, Promise<boolean>>();

function setTheStage(): Stage | null {
  if (stage !== undefined) return stage;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  stage = gl ? { canvas, gl } : null;
  // Without a graphics card the processor draws: start small.
  const about = gl?.getExtension('WEBGL_debug_renderer_info');
  if (gl && about && /swiftshader|llvmpipe|software|basic render/i.test(String(gl.getParameter(about.UNMASKED_RENDERER_WEBGL)))) quality = LEAST;
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    programs.clear();
    coming.clear();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    for (const view of views.keys()) void ready(view.world);
  });
  return stage;
}

const CORNERS = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0); }`;

async function build(world: WorldId): Promise<boolean> {
  const set = setTheStage();
  if (!set) return false;
  const { gl } = set;
  const [{ common }, drawing] = await Promise.all([import('./shaders/common'), shaders[world]()]);
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, CORNERS], [gl.FRAGMENT_SHADER, common + drawing]] as const) {
    const shader = gl.createShader(kind);
    if (!program || !shader) return false;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  // The graphics driver works on it beside the page, where it can. Asking too early would make the page wait.
  const side = gl.getExtension('KHR_parallel_shader_compile');
  while (side && !gl.isContextLost() && !gl.getProgramParameter(program, side.COMPLETION_STATUS_KHR)) {
    await new Promise((resolve) => window.setTimeout(resolve, 16));
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
  const places = new Map<string, WebGLUniformLocation | null>();
  programs.set(world, {
    program,
    at: (name) => {
      if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
      return places.get(name) ?? null;
    },
  });
  for (const [view, state] of views) if (view.world === world) state.dirty = true;
  wake();
  return true;
}

/** Resolves when a world can be drawn. False where there is no WebGL: the sky of its colours stays. */
export function ready(world: WorldId): Promise<boolean> {
  let promise = coming.get(world);
  if (!promise) {
    promise = build(world).catch(() => false);
    coming.set(world, promise);
  }
  return promise;
}

/* ── Colours ───────────────────────────────────────────── */

const TOKENS = {
  uSky: ['sky-1', 'sky-2', 'sky-3', 'sky-4'],
  uGround: ['ground-1', 'ground-2'],
  uWater: ['water-1', 'water-2'],
  uNear: ['near-1', 'near-2', 'near-3'],
  uTrim: ['trim-1', 'trim-2', 'trim-3'],
  uFar: ['far', 'far-lit'],
  uHaze: ['haze'],
  uGlow: ['glow'],
  uAccent: ['accent'],
  uInk: ['ink'],
} as const;
const palettes = new Map<string, [string, Float32Array][]>();

function palette(world: WorldId, appearance: ResolvedAppearance) {
  const key = `${world} ${appearance}`;
  const known = palettes.get(key);
  if (known) return known;
  const probe = document.createElement('span');
  Object.assign(probe.dataset, { world, appearance });
  probe.hidden = true;
  document.body.append(probe);
  const style = getComputedStyle(probe);
  const colours = Object.entries(TOKENS).map(([name, tokens]): [string, Float32Array] => [
    name,
    new Float32Array(
      tokens.flatMap((token) => {
        const hex = style.getPropertyValue(`--sc-${token}`).trim();
        // The build shortens #ffffff to #fff.
        const full = hex.length === 4 ? hex.replace(/[^#]/g, '$&$&') : hex;
        return [1, 3, 5].map((from) => (parseInt(full.slice(from, from + 2), 16) || 0) / 255);
      }),
    ),
  ]);
  probe.remove();
  palettes.set(key, colours);
  return colours;
}

/* ── Views ─────────────────────────────────────────────── */

type State = { dirty: boolean; near: boolean; drawn: number; width: number; height: number; ink: CanvasRenderingContext2D | null };
const views = new Map<View, State>();
const suns = createSuns();
/** Where the sky is at its best when nothing moves. */
const STILL_AT = 7.4;

let frame = 0;
let last = 0;
let clock = STILL_AT;
/** Whether the last frame asked for this one, so the time between them says how long the drawing took. */
let running = false;

/* When the device can't keep up, the views get fewer points, then fewer drawings a second, and in
   the end they only change when you move. The page itself always comes first. */
const LEAST = 0.33;
/** So few points that no view needs fewer. */
const FEW = 90_000;
let quality = 1;
let rare = 1;
let slow = 0;
/** The shortest time between two frames so far: a screen, or a phone that saves power, sets its own pace. */
let pace = 34;

function keepUp(gap: number) {
  pace = Math.min(pace, Math.max(gap, 6));
  if (gap <= Math.max(26, pace * 1.6)) {
    slow = Math.max(0, slow - 0.5);
    return;
  }
  slow += gap > 120 ? 3 : 1;
  if (slow < 9) return;
  slow = 0;
  if (quality > LEAST) quality = Math.max(LEAST, quality * Math.max(0.5, Math.min(0.82, Math.sqrt(30 / gap))));
  else rare = rare === 1 ? 3 : Infinity;
  for (const state of views.values()) state.dirty = true;
}

const isMoving = () => {
  const level = document.documentElement.dataset.motion;
  return (level === 'full' || level === 'light') && !document.hidden;
};

function wake() {
  frame ||= requestAnimationFrame(tick);
}

function tick(now: number) {
  frame = 0;
  const gap = now - last;
  last = now;
  if (running) keepUp(gap);
  const moving = isMoving();
  if (moving) clock += Math.min(gap, 100) / 1000;
  running = false;
  for (const [view, state] of views) {
    if (!state.near) continue;
    const every = moving && view.every > 0 ? view.every * rare : Infinity;
    if (state.dirty || now - state.drawn >= every - 4) {
      if (paint(view, state)) state.drawn = now;
      state.dirty = false;
    }
    running ||= every < Infinity;
  }
  if (running) wake();
}

function paint(view: View, state: State): boolean {
  const program = programs.get(view.world);
  if (!stage || !program || !state.width || !state.height) return false;
  if (!(view.canvas.checkVisibility?.({ visibilityProperty: true }) ?? true)) return false;
  const { gl, canvas } = stage;
  if (gl.isContextLost()) return false;
  const dense = Math.min(window.devicePixelRatio || 1, 2);
  const points = Math.max(view.points * quality * quality, FEW);
  const scale = Math.min(dense, Math.sqrt(points / (state.width * state.height)));
  const width = Math.max(1, Math.round(state.width * scale));
  const height = Math.max(1, Math.round(state.height * scale));
  if (canvas.width < width || canvas.height < height) {
    canvas.width = Math.max(canvas.width, width);
    canvas.height = Math.max(canvas.height, height);
  }
  if (view.canvas.width !== width || view.canvas.height !== height) {
    view.canvas.width = width;
    view.canvas.height = height;
  }
  state.ink ??= view.canvas.getContext('2d', { alpha: false });
  if (!state.ink) return false;

  const { heart, reach, horizon, story, walk = 0, open = 0, calm = 0, foot = 0 } = view.look(state.width, state.height);
  const { at } = program;
  gl.useProgram(program.program);
  gl.viewport(0, 0, width, height);
  gl.uniform2f(at('uSize'), width, height);
  gl.uniform1f(at('uTime'), clock);
  gl.uniform1f(at('uStory'), story);
  gl.uniform1f(at('uWalk'), walk);
  gl.uniform2f(at('uHeart'), ((heart[0] - 0.5) * width) / height, 0.5 - heart[1]);
  gl.uniform1f(at('uReach'), reach);
  gl.uniform1f(at('uHorizon'), 0.5 - horizon);
  gl.uniform1f(at('uOpen'), open);
  gl.uniform1f(at('uCalm'), calm);
  gl.uniform1f(at('uFoot'), foot);
  gl.uniform1f(at('uNight'), view.appearance === 'dark' ? 1 : 0);
  gl.uniform1f(at('uUpright'), width < height ? 1 : 0);
  for (const [name, colours] of palette(view.world, view.appearance)) {
    if (name === 'uHaze' || name === 'uGlow' || name === 'uAccent' || name === 'uInk') gl.uniform3fv(at(name), colours);
    else gl.uniform3fv(at(`${name}[0]`), colours);
  }
  if (view.world === 'trisolaris') {
    const { at: now, trail } = suns.until(clock);
    gl.uniform4fv(at('uBody[0]'), [0, 1, 2].flatMap((i) => [now[i * 3], now[i * 3 + 1], now[i * 3 + 2], 0]));
    gl.uniform4fv(at('uTrail[0]'), trail);
  }
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  state.ink.drawImage(canvas, 0, canvas.height - height, width, height, 0, 0, width, height);
  view.canvas.dataset.drawn = '';
  return true;
}

let watcher: { size: ResizeObserver; near: IntersectionObserver } | undefined;
const byCanvas = new WeakMap<Element, State>();

function watch() {
  if (watcher) return watcher;
  watcher = {
    size: new ResizeObserver((entries) => {
      for (const { target, contentRect } of entries) {
        const state = byCanvas.get(target);
        if (state) Object.assign(state, { width: contentRect.width, height: contentRect.height, dirty: true });
      }
      wake();
    }),
    near: new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        const state = byCanvas.get(target);
        if (!state) continue;
        if (isIntersecting && !state.near) state.dirty = true;
        state.near = isIntersecting;
      }
      wake();
    }, { rootMargin: '10%' }),
  };
  document.addEventListener('visibilitychange', wake);
  new MutationObserver(wake).observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  return watcher;
}

/** Puts a view under the care of the engine. `redraw` when what it looks at has changed; `remove` when it goes. */
export function hang(view: View) {
  const state: State = { dirty: true, near: false, drawn: 0, width: 0, height: 0, ink: null };
  const { size, near } = watch();
  views.set(view, state);
  byCanvas.set(view.canvas, state);
  size.observe(view.canvas);
  near.observe(view.canvas);
  void ready(view.world);
  return {
    redraw() {
      state.dirty = true;
      wake();
    },
    remove() {
      views.delete(view);
      size.unobserve(view.canvas);
      near.unobserve(view.canvas);
    },
  };
}
