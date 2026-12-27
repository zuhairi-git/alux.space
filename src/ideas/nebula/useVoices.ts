'use client';

import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { useStage } from '../useStage';
import type { Draw } from '../types';
import { startJourney, type Journey } from './journey';
import { LAYOUTS, type Place, type Slot, type Slots } from './layouts';
import { SIZES, VOICES } from './voices';

/** The page lays out the words and keeps boxes free between them. The dots go where those boxes are. */
function measure(canvas: HTMLElement): Slots {
  const origin = canvas.getBoundingClientRect();
  const box = (element: Element): Slot => {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { x: left - origin.left, y: top - origin.top, width, height };
  };
  const field = canvas.parentElement!;
  const find = (name: string): Slot[] =>
    Array.from(field.querySelectorAll(`[data-slot='${name}']`), box);
  return {
    field: box(field),
    clusters: find('cluster'), rows: find('row'), ring: find('ring')[0], queue: find('queue')[0],
  };
}

/** Draws the voices where the question puts them. `pointed` is the theme under the mouse. */
export function useVoices(canvas: RefObject<HTMLCanvasElement | null>, question: number, pointed: number | null, direction: 1 | -1) {
  const journey = useRef<Journey | null>(null);
  const places = useRef<Place[] | null>(null);
  const shown = useRef(question);
  const lifts = useRef(SIZES.map(() => 0));

  const draw: Draw = ({ ctx, time, step, still, colours }) => {
    const element = canvas.current;
    if (!element) return false;
    places.current ??= LAYOUTS[question](measure(element), direction);
    journey.current ??= startJourney(places.current);
    if (shown.current !== question) {
      shown.current = question;
      places.current = LAYOUTS[question](measure(element), direction);
      journey.current.leave(time);
    }
    // Before anyone has asked, the voices do not hold quite still.
    const restless = question === 0 && !still;
    const going = journey.current.travel(places.current, time, step, still, direction, (index) => {
      if (!restless) return [0, 0];
      const { mood } = VOICES[index];
      const beat = time * (0.22 + mood * 0.2);
      return [Math.sin(beat + index) * 4, Math.cos(beat * 0.8 + index * 2.4) * 4];
    });

    let lifting = false;
    lifts.current = lifts.current.map((lift, theme) => {
      const goal = theme === pointed ? 1 : 0;
      const next = still || Math.abs(goal - lift) < 0.01 ? goal : lift + (goal - lift) * (1 - Math.exp(-step * 11));
      lifting ||= next !== goal;
      return next;
    });
    const highest = Math.max(...lifts.current);

    const style = getComputedStyle(element);
    const themes = SIZES.map((_, theme) => style.getPropertyValue(`--voice-${theme + 1}`));
    journey.current.dots.forEach((dot, index) => {
      const { theme } = VOICES[index];
      const lift = lifts.current[theme];
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.r * (1 + lift * 0.12), 0, Math.PI * 2);
      const alpha = dot.alpha * (1 - 0.6 * (highest - lift));
      if (dot.tint < 1) {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = colours.soft;
        ctx.fill();
      }
      if (dot.tint > 0) {
        ctx.globalAlpha = alpha * dot.tint;
        ctx.fillStyle = themes[theme];
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
    return going || lifting || restless;
  };
  const wake = useStage(canvas, draw);

  // The boxes moved: the page became wider or narrower, or a typeface arrived.
  const settle = useCallback(() => {
    places.current = null;
    wake();
  }, [wake]);
  useEffect(() => {
    const field = canvas.current?.parentElement;
    if (!field) return;
    const boxes = new ResizeObserver(settle);
    [field, ...field.querySelectorAll('[data-slot], [data-words]')].forEach((element) => boxes.observe(element));
    return () => boxes.disconnect();
  }, [canvas, settle]);
}
