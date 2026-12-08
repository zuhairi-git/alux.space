/**
 * Multiverse — printed-comic layers behind the page.
 *
 * Halftone clouds, an ink panel, a burst and speed lines sit at different
 * depths and parallax with scroll. They move "on twos": positions update at
 * 12 fps, not 60, the stepped cadence of hand-drawn animation, and the ink
 * "boils" (shifts by a pixel) every other frame. Every so often the layer
 * mis-registers for a split second — a controlled glitch, at most once every
 * nine seconds, never on text. All of it stops when motion is reduced.
 */

import type { WorldEffect, WorldEffectContext } from '../types';

const LAYERS: Array<{ name: string; depth: number; svg?: string }> = [
  { name: 'dots-a', depth: 0.18 },
  { name: 'dots-b', depth: 0.32 },
  { name: 'panel', depth: 0.1 },
  {
    name: 'burst',
    depth: 0.42,
    svg: '<svg viewBox="0 0 200 200" aria-hidden="true"><polygon points="100,4 118,62 176,30 142,84 198,104 140,118 170,176 112,142 96,198 82,140 24,170 58,116 2,96 60,80 28,24 86,60" /></svg>',
  },
  { name: 'lines', depth: 0.06 },
];

const FRAME_MS = 1000 / 12;

const multiverse: WorldEffect = (host, initial) => {
  let ctx: WorldEffectContext = initial;
  const nodes = LAYERS.map((layer) => {
    const node = document.createElement('div');
    node.className = `mv-layer mv-layer--${layer.name}`;
    if (layer.svg) node.innerHTML = layer.svg;
    host.appendChild(node);
    return { node, depth: layer.depth };
  });

  let raf = 0;
  let lastFrame = 0;
  let frame = 0;
  let glitchTimer = 0;
  let glitchEnd = 0;

  const paint = (now: number) => {
    raf = 0;
    if (now - lastFrame < FRAME_MS) {
      raf = requestAnimationFrame(paint);
      return;
    }
    lastFrame = now;
    frame++;
    const y = window.scrollY;
    for (const { node, depth } of nodes) {
      // Quantise to whole pixels so the stepped motion reads as drawn frames.
      node.style.transform = `translate3d(0, ${Math.round(-y * depth)}px, 0)`;
    }
    host.dataset.frame = String(Math.floor(frame / 2) % 2);
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(paint);
  };

  const boil = window.setInterval(() => {
    if (!document.hidden && !ctx.reducedMotion && !raf) raf = requestAnimationFrame(paint);
  }, FRAME_MS * 2);

  const scheduleGlitch = () => {
    glitchTimer = window.setTimeout(() => {
      if (!document.hidden && !ctx.reducedMotion) {
        host.classList.add('is-glitching');
        glitchEnd = window.setTimeout(() => host.classList.remove('is-glitching'), 180);
      }
      scheduleGlitch();
    }, 9000 + Math.random() * 6000);
  };

  const start = () => {
    window.addEventListener('scroll', onScroll, { passive: true });
    scheduleGlitch();
    onScroll();
  };
  const stop = () => {
    window.removeEventListener('scroll', onScroll);
    window.clearTimeout(glitchTimer);
    window.clearTimeout(glitchEnd);
    host.classList.remove('is-glitching');
    cancelAnimationFrame(raf);
    raf = 0;
  };

  if (!initial.reducedMotion) start();

  return {
    update(next) {
      const was = ctx.reducedMotion;
      ctx = next;
      if (was && !next.reducedMotion) start();
      if (!was && next.reducedMotion) stop();
    },
    dispose() {
      stop();
      window.clearInterval(boil);
      nodes.forEach(({ node }) => node.remove());
      delete host.dataset.frame;
    },
  };
};

export default multiverse;
