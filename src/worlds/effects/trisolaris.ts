/**
 * Trisolaris — a live three-body simulation behind the page.
 *
 * Three equal masses start on the figure-eight choreography (Chenciner &
 * Montgomery, 2000) with a tiny random perturbation. The orbit holds for a
 * while, then the perturbation grows and the system turns chaotic — the
 * whole point of the world. When a body is flung out, the system fades and
 * a new era begins with a new perturbation.
 *
 * The pointer is a light fourth mass: move it near the bodies and they bend
 * towards it. Leapfrog integration with softening; 30 fps cap; paused in
 * background tabs; a single still frame when motion is reduced.
 */

import type { WorldEffect, WorldEffectContext } from '../types';
import { createFrameLoop, createViewportCanvas, cssVar, rgba, toRgb } from './shared';

interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  ax: number;
  ay: number;
}

const SOFTENING2 = 0.0025;
const DT = 0.004;
const SIM_SPEED = 0.32; // simulation time units per real second
const ESCAPE_RADIUS = 3.4;
const POINTER_MASS = 0.35;

function seed(): Body[] {
  // Figure-eight initial conditions (G = m = 1).
  const p = { x: 0.97000436, y: -0.24308753 };
  const v3 = { x: -0.93240737, y: -0.86473146 };
  const bodies: Body[] = [
    { x: p.x, y: p.y, vx: -v3.x / 2, vy: -v3.y / 2, ax: 0, ay: 0 },
    { x: -p.x, y: -p.y, vx: -v3.x / 2, vy: -v3.y / 2, ax: 0, ay: 0 },
    { x: 0, y: 0, vx: v3.x, vy: v3.y, ax: 0, ay: 0 },
  ];
  // Perturb, rotate, and remove centre-of-mass drift.
  const jitter = () => (Math.random() - 0.5) * 0.05;
  bodies[2].vx += jitter();
  bodies[2].vy += jitter();
  bodies[0].x += jitter() * 0.4;
  const angle = Math.random() * Math.PI * 2;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  let cvx = 0;
  let cvy = 0;
  for (const b of bodies) {
    const x = b.x * cos - b.y * sin;
    const y = b.x * sin + b.y * cos;
    const vx = b.vx * cos - b.vy * sin;
    const vy = b.vx * sin + b.vy * cos;
    Object.assign(b, { x, y, vx, vy });
    cvx += vx / 3;
    cvy += vy / 3;
  }
  for (const b of bodies) {
    b.vx -= cvx;
    b.vy -= cvy;
  }
  return bodies;
}

function accelerate(bodies: Body[], pointer: { x: number; y: number } | null) {
  for (const b of bodies) {
    b.ax = 0;
    b.ay = 0;
  }
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const dx = bodies[j].x - bodies[i].x;
      const dy = bodies[j].y - bodies[i].y;
      const r2 = dx * dx + dy * dy + SOFTENING2;
      const inv = 1 / (r2 * Math.sqrt(r2));
      bodies[i].ax += dx * inv;
      bodies[i].ay += dy * inv;
      bodies[j].ax -= dx * inv;
      bodies[j].ay -= dy * inv;
    }
  }
  if (pointer) {
    for (const b of bodies) {
      const dx = pointer.x - b.x;
      const dy = pointer.y - b.y;
      const r2 = dx * dx + dy * dy + 0.04;
      const inv = POINTER_MASS / (r2 * Math.sqrt(r2));
      b.ax += dx * inv;
      b.ay += dy * inv;
    }
  }
}

function step(bodies: Body[], pointer: { x: number; y: number } | null) {
  for (const b of bodies) {
    b.vx += b.ax * DT * 0.5;
    b.vy += b.ay * DT * 0.5;
    b.x += b.vx * DT;
    b.y += b.vy * DT;
  }
  accelerate(bodies, pointer);
  for (const b of bodies) {
    b.vx += b.ax * DT * 0.5;
    b.vy += b.ay * DT * 0.5;
  }
}

const trisolaris: WorldEffect = (host, initial) => {
  let ctx: WorldEffectContext = initial;
  let palette = readPalette();
  let center = { x: 0, y: 0 };
  let scale = 1;

  const surface = createViewportCanvas(host, {
    maxDpr: initial.lowPower ? 1 : 1.5,
    onResize: () => {
      layout();
      if (ctx.reducedMotion) drawStill();
    },
  });
  if (!surface) return { dispose: () => {} };
  const { ctx: g } = surface;

  const trailLength = initial.lowPower ? 140 : 300;
  let bodies = seed();
  let trails: Array<Array<[number, number]>> = bodies.map(() => []);
  let simTime = 0;
  let accumulator = 0;
  let fade = 0; // 0 → 1 fade-in, then held at 1; negative while fading out
  let lastClose = -Infinity;
  let pointer: { x: number; y: number } | null = null;
  let pointerSeen = 0;

  // A small instrument read-out drawn beside the system (canvas text: it is
  // decorative, and drawing it here keeps it clear of the page's own UI).
  let readoutText = '';
  let readoutAt = 0;

  function readPalette() {
    return {
      bodies: [toRgb(cssVar('--fx-1')), toRgb(cssVar('--fx-2')), toRgb(cssVar('--fx-3'))] as Array<[number, number, number]>,
      ink: toRgb(cssVar('--fx-ink')),
      accent: toRgb(cssVar('--primary')),
      surface: toRgb(cssVar('--background')),
      mono: cssVar('--font-mono') || 'ui-monospace, monospace',
    };
  }

  function layout() {
    const { width, height } = surface!;
    if (width < 768) {
      center = { x: width * 0.5, y: height * 0.3 };
      scale = Math.min(width, height) * 0.2;
    } else {
      center = { x: width * 0.68, y: height * 0.5 };
      scale = Math.min(width * 0.5, height) * 0.3;
    }
  }
  layout();

  const toScreen = (x: number, y: number): [number, number] => [center.x + x * scale, center.y + y * scale];

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    pointer = { x: (event.clientX - center.x) / scale, y: (event.clientY - center.y) / scale };
    pointerSeen = performance.now();
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  function advance(seconds: number, now: number) {
    accumulator += seconds * SIM_SPEED;
    const activePointer = pointer && now - pointerSeen < 2000 ? pointer : null;
    let guard = 0;
    while (accumulator >= DT && guard++ < 400) {
      step(bodies, activePointer);
      accumulator -= DT;
      simTime += DT;
    }

    let minPair = Infinity;
    for (let i = 0; i < 3; i++) {
      for (let j = i + 1; j < 3; j++) {
        minPair = Math.min(minPair, Math.hypot(bodies[i].x - bodies[j].x, bodies[i].y - bodies[j].y));
      }
    }
    if (minPair < 0.3) lastClose = now;

    const escaped = bodies.some((b) => Math.hypot(b.x, b.y) > ESCAPE_RADIUS);
    if (escaped && fade > 0) fade = -fade; // begin fading out from the current opacity

    bodies.forEach((b, i) => {
      const trail = trails[i];
      trail.push([b.x, b.y]);
      if (trail.length > trailLength) trail.shift();
    });
    return minPair;
  }

  // The calibrated instrument ring (after CenterUX's orbital study): 60
  // ticks, cardinal marks, a dashed inner orbit and the degree scale. The
  // ticks turn very slowly; the labels stay put.
  function drawInstrument(alpha: number, now: number) {
    const R = scale * 1.55;
    const [cx, cy] = toScreen(0, 0);
    const spin = ctx.reducedMotion ? 0 : (now / 1000) * ((Math.PI * 2) / 240);
    g.save();
    g.translate(cx, cy);
    g.lineWidth = 1;
    g.strokeStyle = rgba(palette.ink, 0.3 * alpha);
    g.beginPath();
    g.arc(0, 0, R, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([1, 9]);
    g.strokeStyle = rgba(palette.ink, 0.35 * alpha);
    g.beginPath();
    g.arc(0, 0, R * 0.94, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([]);
    g.rotate(spin);
    for (let i = 0; i < 60; i++) {
      const major = i % 5 === 0;
      const a = (i / 60) * Math.PI * 2;
      const r0 = R + 6;
      const r1 = r0 + (major ? 11 : 5);
      g.strokeStyle = rgba(palette.ink, (major ? 0.42 : 0.24) * alpha);
      g.beginPath();
      g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      g.stroke();
    }
    g.rotate(-spin);
    // Cardinal marks and the centre cross.
    g.strokeStyle = rgba(palette.ink, 0.4 * alpha);
    g.beginPath();
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
      g.moveTo(dx * (R + 22), dy * (R + 22));
      g.lineTo(dx * (R + 34), dy * (R + 34));
    }
    g.moveTo(-12, 0);
    g.lineTo(12, 0);
    g.moveTo(0, -12);
    g.lineTo(0, 12);
    g.stroke();
    if (surface!.width >= 768) {
      g.font = `500 10px ${palette.mono}`;
      g.fillStyle = rgba(palette.ink, 0.55 * alpha);
      g.textAlign = 'center';
      g.fillText('090°', 0, -R - 42);
      g.fillText('270°', 0, R + 52);
      g.textAlign = 'end';
      g.fillText('180°', -R - 40, 4);
      g.textAlign = 'start';
      g.fillText('000°', R + 40, 4);
    }
    g.restore();
  }

  function draw(alpha: number, now = 0) {
    const { width, height } = surface!;
    g.clearRect(0, 0, width, height);
    const dark = ctx.appearance === 'dark';
    drawInstrument(alpha, now);

    // Trails, fading towards their tails.
    g.globalCompositeOperation = dark ? 'lighter' : 'source-over';
    trails.forEach((trail, i) => {
      const color = palette.bodies[i];
      const chunk = 12;
      for (let s = 0; s < trail.length - 1; s += chunk) {
        const t = s / trail.length;
        g.beginPath();
        const [x0, y0] = toScreen(trail[s][0], trail[s][1]);
        g.moveTo(x0, y0);
        for (let k = s + 1; k < Math.min(s + chunk + 1, trail.length); k++) {
          const [x, y] = toScreen(trail[k][0], trail[k][1]);
          g.lineTo(x, y);
        }
        g.strokeStyle = rgba(color, t * (dark ? 0.6 : 0.65) * alpha);
        g.lineWidth = 1.15;
        g.stroke();
      }
    });
    g.globalCompositeOperation = 'source-over';

    // Suns: lit spheres cut out of the trail, a halo ring and a label.
    const k = Math.max(0.7, Math.min(1.25, scale / 220));
    const radii = [9 * k, 7 * k, 5.5 * k];
    bodies.forEach((b, i) => {
      const [x, y] = toScreen(b.x, b.y);
      const color = palette.bodies[i];
      const r = radii[i];
      const glow = g.createRadialGradient(x, y, r, x, y, r * 4);
      glow.addColorStop(0, rgba(color, (dark ? 0.35 : 0.18) * alpha));
      glow.addColorStop(1, rgba(color, 0));
      g.fillStyle = glow;
      g.beginPath();
      g.arc(x, y, r * 4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = rgba(palette.surface, alpha);
      g.beginPath();
      g.arc(x, y, r + 3, 0, Math.PI * 2);
      g.fill();
      const sphere = g.createRadialGradient(x - r * 0.4, y - r * 0.5, r * 0.1, x, y, r);
      sphere.addColorStop(0, rgba([255, 248, 223], alpha));
      sphere.addColorStop(0.3, rgba(color, alpha));
      sphere.addColorStop(1, rgba([color[0] * 0.45, color[1] * 0.45, color[2] * 0.45], alpha));
      g.fillStyle = sphere;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = rgba(color, 0.5 * alpha);
      g.lineWidth = 0.8;
      g.beginPath();
      g.arc(x, y, r + 8, 0, Math.PI * 2);
      g.stroke();
      if (width >= 768) {
        g.beginPath();
        g.moveTo(x + r + 12, y - 7);
        g.lineTo(x + r + 30, y - 7);
        g.stroke();
        g.font = `500 10px ${palette.mono}`;
        g.fillStyle = rgba(color, 0.9 * alpha);
        g.textAlign = 'start';
        g.fillText(`0${i + 1}`, x + r + 14, y - 12);
      }
    });

    if (readoutText && width >= 768) {
      const [cx, cy] = toScreen(0, 0);
      g.font = `500 10px ${palette.mono}`;
      g.fillStyle = rgba(palette.accent, 0.75 * alpha);
      g.textAlign = 'center';
      g.fillText(readoutText, cx, cy + scale * 1.55 + 76);
      g.textAlign = 'start';
    }
  }

  function writeReadout(now: number, minPair: number) {
    if (now - readoutAt < 250) return;
    readoutAt = now;
    const chaotic = now - lastClose < 2500;
    readoutText = `T+ ${simTime.toFixed(1).padStart(6, '0')}   ·   Δmin ${minPair.toFixed(2)}   ·   ${ctx
      .t(chaotic ? 'worlds.trisolaris.eraChaotic' : 'worlds.trisolaris.eraStable')
      .toUpperCase()}`;
  }

  function drawStill() {
    bodies = seed();
    trails = bodies.map(() => []);
    for (let i = 0; i < trailLength; i++) advance(1 / 30, 0);
    readoutText = '';
    draw(1);
  }

  const loop = createFrameLoop((delta, now) => {
    if (fade >= 0) fade = Math.min(1, fade + delta / 1600);
    else {
      fade += delta / 1400; // fading out: towards 0, then a new era
      if (fade >= 0) {
        bodies = seed();
        trails = bodies.map(() => []);
        simTime = 0;
        fade = 0;
      }
    }
    const minPair = advance(delta / 1000, now);
    draw(fade >= 0 ? fade : -fade, now);
    writeReadout(now, minPair);
  }, initial.lowPower ? 24 : 30);

  if (initial.reducedMotion) drawStill();
  else loop.start();

  return {
    update(next) {
      const motionChanged = next.reducedMotion !== ctx.reducedMotion;
      ctx = next;
      palette = readPalette();
      if (motionChanged) {
        if (next.reducedMotion) {
          loop.stop();
          drawStill();
        } else loop.start();
      } else if (next.reducedMotion) drawStill();
    },
    dispose() {
      loop.dispose();
      window.removeEventListener('pointermove', onPointer);
      surface.dispose();
    },
  };
};

export default trisolaris;
