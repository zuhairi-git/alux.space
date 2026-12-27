'use client';

import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { Frame, StageProps } from '../types';
import { useStage } from '../useStage';
import { HANDLE, makeLayout, type Layout } from './layout';
import { paintThread } from './paint';
import { movePull, newPull } from './pull';
import { clamp, isFree, lay, middleOf, newShape, pullAt } from './thread';
import './knot.css';

/** One key press, and one with Page Up or Page Down: about a loop. */
const KEY = 0.05;
const PAGE = 0.2;
/** Where the straight thread counts as straight: the last bit is only the start of the thread lying down. */
const STRAIGHT = 0.985;
/** How stiff the way from one end to the other is. It takes its time: this is where the knot comes loose. */
const WAY = 16;

/** A knot whose end can be pulled until it is one line with five loops, one for every step of the work. */
export default function Stage({ words, direction }: StageProps<'original'>) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const names = useRef<(HTMLLIElement | null)[]>([]);
  const pull = useRef(newPull());
  const shape = useRef(newShape());
  const layout = useRef<Layout | null>(null);
  const grab = useRef({ pointer: 0, from: 0, at: 0, moved: false, last: 0 });
  /** What a screen reader is told. It changes when a place is reached or chosen, not on the way. */
  const [told, setTold] = useState({ percent: 0, out: '' });
  const [straight, setStraight] = useState(false);

  const tell = (at: number) => {
    const now = layout.current;
    if (!now) return;
    const there = newShape();
    lay(now.thread, pullAt(now.thread, handAt(at)), 0, there);
    const out = words.steps.filter((_, i) => isFree(there, now.thread.loops[i], now.names[i])).join(', ');
    setTold({ percent: Math.round(at * 100), out });
  };
  const handAt = (at: number) => {
    const { hand, end } = layout.current!.thread;
    return hand[0] + (end - hand[0]) * at;
  };

  /** Measures the words and fits everything, when the stage or a typeface changed. */
  const fit = (width: number, height: number) => {
    const sizes = {
      width, height,
      names: names.current.map((name) => name?.offsetWidth ?? 0),
      nameHeight: names.current[0]?.offsetHeight ?? 0,
      doneHeight: done.current?.offsetHeight ?? 0,
    };
    const old = layout.current;
    const same = old && (['width', 'height', 'nameHeight', 'doneHeight'] as const).every((key) => old[key] === sizes[key]) && old.names.every((name, i) => name === sizes.names[i]);
    if (!same) layout.current = makeLayout(sizes);
    return layout.current!;
  };

  const moving = useRef(false);
  const wake = useStage(canvas, ({ ctx, width, height, step, still, colours }: Frame) => {
    if (!root.current || !handle.current || !done.current) return false;
    const now = moving.current && layout.current?.width === width && layout.current.height === height ? layout.current : fit(width, height);
    const more = movePull(pull.current, step, still);
    moving.current = more;

    const { thread, base, weight, gap } = now;
    const { at, sway } = pull.current;
    const hand = handAt(at);
    lay(thread, pullAt(thread, hand), sway, shape.current);
    ctx.save();
    if (direction < 0) ctx.transform(-1, 0, 0, 1, width, 0);
    paintThread(ctx, shape.current, hand, base, weight, gap, colours.accent);
    ctx.restore();

    handle.current.style.transform = `translate(${(hand - HANDLE) * direction}px, ${base - HANDLE}px)`;
    done.current.style.transform = `translateY(${now.doneTop}px)`;
    root.current.toggleAttribute('data-done', at > STRAIGHT);
    placeNames(now, hand);
    if (!more && !pull.current.held) setStraight(at === 1);
    return more;
  });

  /** Each name hangs under its loop, and shows once nothing of the knot is over it any more. */
  const placeNames = ({ thread, namesTop, nameHeight, names: widths, width, rows }: Layout, hand: number) => {
    thread.loops.forEach((loop, i) => {
      const name = names.current[i];
      if (!name) return;
      const half = widths[i] / 2;
      const middle = clamp(middleOf(shape.current, loop) + hand, half, width - half);
      name.toggleAttribute('data-out', isFree(shape.current, loop, widths[i]));
      name.style.transform = `translate(${(middle - half) * direction}px, ${namesTop + (i % rows) * nameHeight}px)`;
    });
  };

  const go = (to: number, stiff: number) => {
    pull.current.to = clamp(to);
    pull.current.stiff = stiff;
    tell(pull.current.to);
    wake();
  };
  const hold = (event: PointerEvent<HTMLDivElement>) => {
    // One finger pulls: a second one does not take the thread over.
    if (event.button !== 0 || pull.current.held || !layout.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    grab.current = { pointer: event.pointerId, from: event.clientX, at: pull.current.at, moved: false, last: event.timeStamp };
    pull.current.held = true;
    pull.current.speed = 0;
  };
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (!pull.current.held || event.pointerId !== grab.current.pointer || !layout.current) return;
    const by = (event.clientX - grab.current.from) * direction;
    // A small tremble of the finger is still a tap.
    if (Math.abs(by) > 5) grab.current.moved = true;
    grab.current.last = event.timeStamp;
    pull.current.at = clamp(grab.current.at + by / (handAt(1) - handAt(0)));
    wake();
  };
  const release = (event: PointerEvent<HTMLDivElement>) => {
    if (!pull.current.held || event.pointerId !== grab.current.pointer) return;
    pull.current.held = false;
    const { at, speed } = pull.current;
    if (!grab.current.moved) {
      // A tap does the whole way: not everyone can drag.
      if (event.type === 'pointerup') go(at > STRAIGHT ? 0 : 1, WAY);
      // Taken away by the browser: it goes on to where it was going.
      else wake();
      return;
    }
    // A hand that stopped before it let go throws nothing.
    const thrown = event.timeStamp - grab.current.last < 80 ? clamp(speed, -2, 2) * 0.12 : 0;
    const to = at + thrown;
    go(to > 0.94 ? 1 : to < 0.04 ? 0 : to, 60);
  };
  const press = (event: KeyboardEvent<HTMLDivElement>) => {
    const { to } = pull.current;
    const places: Record<string, number> = {
      ArrowRight: to + KEY * direction, ArrowLeft: to - KEY * direction, ArrowUp: to + KEY, ArrowDown: to - KEY,
      PageUp: to + PAGE, PageDown: to - PAGE, Home: 0, End: 1,
    };
    if (!(event.key in places) || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    go(places[event.key], event.key === 'Home' || event.key === 'End' ? WAY : 60);
  };

  return (
    <div ref={root} className="knot">
      <canvas ref={canvas} className="idea-canvas" aria-hidden="true" />
      <ol className="knot-steps">
        {words.steps.map((step, i) => (
          <li key={step} ref={(element) => { names.current[i] = element; }} className="knot-step">{step}</li>
        ))}
      </ol>
      <p ref={done} className="knot-done" aria-hidden="true">{words.done}</p>
      <p className="sr-only" role="status">{straight ? words.done : ''}</p>
      <div
        ref={handle}
        className="knot-handle"
        role="slider"
        tabIndex={0}
        aria-label={words.grip}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={told.percent}
        aria-valuetext={told.out ? `${told.percent}%: ${told.out}` : `${told.percent}%`}
        onPointerDown={hold}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onKeyDown={press}
      >
        <svg className="knot-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  );
}
