/**
 * Hextech — drifting motes of brass, arc-blue and emerald energy.
 *
 * Motes rise slowly through the page like dust lit by a forge, each with its
 * own flicker. The pointer is a small charge: motes near it are pushed aside
 * and briefly flare, so moving through the page leaves a wake of light.
 * Colours come from --fx-1..3; 30 fps cap; paused when hidden; a still
 * scatter when motion is reduced.
 */

import type { WorldEffect, WorldEffectContext } from '../types';
import { createFrameLoop, createViewportCanvas, cssVar, rgba, toRgb } from './shared';

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hue: 0 | 1 | 2;
  phase: number;
  flare: number;
}

const hextech: WorldEffect = (host, initial) => {
  let ctx: WorldEffectContext = initial;
  const surface = createViewportCanvas(host, { maxDpr: initial.lowPower ? 1 : 1.5, onResize: () => ctx.reducedMotion && draw(0) });
  if (!surface) return { dispose: () => {} };
  const { ctx: g } = surface;

  let palette = read();
  function read() {
    return [toRgb(cssVar('--fx-1')), toRgb(cssVar('--fx-2')), toRgb(cssVar('--fx-3'))] as Array<[number, number, number]>;
  }

  const count = initial.lowPower ? 28 : Math.min(70, Math.round((surface.width * surface.height) / 22000));
  const spawn = (anywhere: boolean): Mote => ({
    x: Math.random() * surface.width,
    y: anywhere ? Math.random() * surface.height : surface.height + 10,
    vx: (Math.random() - 0.5) * 0.008,
    vy: -(0.008 + Math.random() * 0.022),
    r: 0.6 + Math.random() * 1.8,
    hue: (Math.random() < 0.55 ? 0 : Math.random() < 0.7 ? 1 : 2) as Mote['hue'],
    phase: Math.random() * Math.PI * 2,
    flare: 0,
  });
  const motes: Mote[] = Array.from({ length: count }, () => spawn(true));

  let pointer: { x: number; y: number; t: number } | null = null;
  const onPointer = (event: PointerEvent) => {
    pointer = { x: event.clientX, y: event.clientY, t: performance.now() };
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  function draw(time: number) {
    const { width, height } = surface!;
    const dark = ctx.appearance === 'dark';
    g.clearRect(0, 0, width, height);
    g.globalCompositeOperation = dark ? 'lighter' : 'source-over';
    for (const m of motes) {
      const flicker = 0.55 + 0.45 * Math.sin(time * 0.0016 + m.phase);
      const alpha = Math.min(1, (dark ? 0.55 : 0.4) * flicker + m.flare * 0.6);
      const color = palette[m.hue];
      const halo = m.r * (dark ? 7 : 4.5) * (1 + m.flare);
      const gradient = g.createRadialGradient(m.x, m.y, 0, m.x, m.y, halo);
      gradient.addColorStop(0, rgba(color, alpha * 0.5));
      gradient.addColorStop(1, rgba(color, 0));
      g.fillStyle = gradient;
      g.beginPath();
      g.arc(m.x, m.y, halo, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = rgba(color, Math.min(1, alpha + 0.2));
      g.beginPath();
      g.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalCompositeOperation = 'source-over';
  }

  const loop = createFrameLoop((delta, now) => {
    const { width, height } = surface!;
    const active = pointer && now - pointer.t < 1200 ? pointer : null;
    for (let i = 0; i < motes.length; i++) {
      const m = motes[i];
      m.x += (m.vx + Math.sin(now * 0.0004 + m.phase) * 0.006) * delta;
      m.y += m.vy * delta;
      if (active) {
        const dx = m.x - active.x;
        const dy = m.y - active.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) {
          const d = Math.sqrt(d2) || 1;
          const push = (1 - d / 140) * 0.9;
          m.x += (dx / d) * push * delta * 0.06;
          m.y += (dy / d) * push * delta * 0.06;
          m.flare = Math.min(1, m.flare + push * 0.2);
        }
      }
      m.flare = Math.max(0, m.flare - delta / 900);
      if (m.y < -20 || m.x < -20 || m.x > width + 20) motes[i] = spawn(false);
      else if (m.y > height + 20) m.y = -10;
    }
    draw(now);
  }, initial.lowPower ? 24 : 30);

  if (initial.reducedMotion) draw(0);
  else loop.start();

  return {
    update(next) {
      const motionChanged = next.reducedMotion !== ctx.reducedMotion;
      ctx = next;
      palette = read();
      if (motionChanged && !next.reducedMotion) {
        loop.start();
      } else if (next.reducedMotion) {
        loop.stop();
        draw(0);
      }
    },
    dispose() {
      loop.dispose();
      window.removeEventListener('pointermove', onPointer);
      surface.dispose();
    },
  };
};

export default hextech;
