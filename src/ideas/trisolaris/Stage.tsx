'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import type { StageProps } from '../types';
import { faceOf, useStage } from '../useStage';
import './balance.css';
import { createBalance, NAMES } from './balance';

const ARROWS: Record<string, readonly [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
/** A pause this long after the last arrow key counts as letting go. */
const PAUSE = 700;

/** People, business and technology pull at the product. Stand them in balance and it holds its course. */
export default function Stage({ words, direction }: StageProps<'trisolaris'>) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const handles = useRef<(HTMLButtonElement | null)[]>([]);
  const [balance] = useState(() => createBalance(direction));
  const [state, setState] = useState(balance.state);
  const [held, setHeld] = useState<number | null>(null);
  const grab = useRef({ pointer: 0, x: 0, y: 0 });
  const pause = useRef(0);

  const wake = useStage(canvas, (frame) => {
    const element = canvas.current;
    if (!element) return false;
    const more = balance.draw(frame, words.product, faceOf(element, 'body'));
    balance.bodies.forEach((body, n) => {
      const handle = handles.current[n];
      if (!handle) return;
      handle.style.transform = `translate(${body.x.toFixed(2)}px, ${body.y.toFixed(2)}px)`;
      handle.style.setProperty('--side', String(balance.nameSides[n]));
    });
    root.current?.setAttribute('data-ready', '');
    if (balance.state !== state) setState(balance.state);
    return more;
  });

  // The names decide how close to the edge and to each other the bodies can come.
  useEffect(() => {
    const names = handles.current.flatMap((handle) => handle?.querySelector<HTMLElement>('.balance-name') ?? []);
    const size = new ResizeObserver(() => {
      balance.measure((handles.current[0]?.offsetWidth ?? 48) / 2, Math.max(...names.map((name) => name.offsetWidth)), names[0].offsetHeight);
      wake();
    });
    names.forEach((name) => size.observe(name));
    return () => {
      size.disconnect();
      window.clearTimeout(pause.current);
    };
  }, [balance, wake]);

  const letGo = () => {
    balance.release(pause.current > 0);
    window.clearTimeout(pause.current);
    pause.current = 0;
    wake();
  };
  /** Where a pointer is on the stage, also when the page has scrolled under it. */
  const pointOf = (event: PointerEvent) => {
    const { left, top } = canvas.current!.getBoundingClientRect();
    return { x: event.clientX - left, y: event.clientY - top };
  };
  const down = (event: PointerEvent<HTMLButtonElement>, n: number) => {
    if (event.button || held !== null) return;
    if (pause.current) letGo();
    event.currentTarget.setPointerCapture(event.pointerId);
    const at = pointOf(event);
    grab.current = { pointer: event.pointerId, x: balance.bodies[n].x - at.x, y: balance.bodies[n].y - at.y };
    balance.hold(n);
    setHeld(n);
    wake();
  };
  const move = (event: PointerEvent<HTMLButtonElement>, n: number) => {
    if (held !== n || event.pointerId !== grab.current.pointer) return;
    const at = pointOf(event);
    balance.moveTo({ x: at.x + grab.current.x, y: at.y + grab.current.y });
    wake();
  };
  const up = (event: PointerEvent, n: number) => {
    if (held !== n || event.pointerId !== grab.current.pointer) return;
    setHeld(null);
    letGo();
  };
  const key = (event: KeyboardEvent, n: number) => {
    const arrow = ARROWS[event.key];
    if (!arrow || held !== null) return;
    event.preventDefault();
    if (!pause.current) balance.hold(n);
    const step = event.shiftKey ? 40 : 10;
    balance.moveBy(arrow[0] * step, arrow[1] * step);
    window.clearTimeout(pause.current);
    pause.current = window.setTimeout(letGo, PAUSE);
    wake();
  };

  const [a, b] = state === 'balanced' ? [] : state.map((n) => words[NAMES[n]]);
  return (
    <div className="balance" ref={root}>
      <div className="balance-field">
        <canvas ref={canvas} className="idea-canvas" aria-hidden="true" />
        {NAMES.map((name, n) => (
          <button
            key={name}
            ref={(element) => {
              handles.current[n] = element;
            }}
            type="button"
            className="balance-body"
            style={{ '--colour': `var(--sc-trim-${n + 1})` } as CSSProperties}
            data-held={held === n || undefined}
            aria-label={words.move.replace('{{name}}', words[name])}
            onPointerDown={(event) => down(event, n)}
            onPointerMove={(event) => move(event, n)}
            onPointerUp={(event) => up(event, n)}
            onPointerCancel={(event) => up(event, n)}
            onLostPointerCapture={(event) => up(event, n)}
            onKeyDown={(event) => key(event, n)}
            onFocus={(event) => {
              if (event.currentTarget.matches(':focus-visible')) balance.point(n);
              wake();
            }}
            onBlur={() => {
              if (pause.current) letGo();
              balance.point(null);
              wake();
            }}
            onClick={(event) => {
              // Only from a keyboard or a screen reader, which may keep the arrow keys: go where it balances the other two.
              if (event.detail) return;
              if (pause.current) letGo();
              balance.settle(n);
              wake();
            }}
          >
            <span className="balance-disc" />
            <span className="balance-name">{words[name]}</span>
          </button>
        ))}
      </div>
      <p className="balance-state" role="status">
        {a && b ? words.pulling.replace('{{a}}', a).replace('{{b}}', b) : words.balanced}
      </p>
    </div>
  );
}
