'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import { useMotionLevel } from '@/design-system/space/motion';
import { PASS, useScrollProgress } from '@/design-system/space/scroll';
import './room.css';

/** How far the view behind the glass moves against its frame, in pixels, when the mouse crosses the screen. */
const LEAN = 14;

interface PaneProps {
  /** The picture behind the window. */
  src?: string;
  /** Says what it shows. Leave it out where the words beside it do. */
  alt?: string;
  sizes?: string;
  priority?: boolean;
  /** Something else to look at instead of a picture: a view of the world. */
  children?: ReactNode;
  className?: string;
}

/**
 * A window in the wall. The wall has a thickness, and what is behind it lies further away: it
 * moves less than the frame while you scroll, and against it when you lean to one side.
 */
export default function Pane({ src, alt = '', sizes = '100vw', priority = false, children, className = '' }: PaneProps) {
  const level = useMotionLevel();
  const root = useRef<HTMLSpanElement>(null);
  const view = useRef<HTMLSpanElement>(null);
  const now = useRef({ rise: 0, near: 1, x: 0, y: 0 });

  const draw = () => {
    const { rise, near, x, y } = now.current;
    if (view.current) view.current.style.transform = `translate3d(${x.toFixed(2)}px, calc(${rise.toFixed(2)}% + ${y.toFixed(2)}px), 0) scale(${near.toFixed(4)})`;
  };
  const latest = useRef(draw);
  useEffect(() => {
    latest.current = draw;
  });

  useScrollProgress(
    root,
    (progress) => {
      if (progress === null) {
        if (view.current) view.current.style.transform = '';
        return;
      }
      now.current.rise = (progress - 0.5) * 7;
      now.current.near = 1 + Math.max(0, progress - 0.5) * 0.12;
      draw();
    },
    { range: PASS },
  );

  useEffect(() => {
    if (level !== 'full') return;
    const state = now.current;
    const target = { x: 0, y: 0 };
    let frame = 0;
    const settle = () => {
      state.x += (target.x - state.x) * 0.08;
      state.y += (target.y - state.y) * 0.08;
      latest.current();
      frame = Math.abs(target.x - state.x) + Math.abs(target.y - state.y) > 0.1 ? requestAnimationFrame(settle) : 0;
    };
    const point = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      target.x = (event.clientX / window.innerWidth - 0.5) * 2 * LEAN;
      target.y = (event.clientY / window.innerHeight - 0.5) * LEAN;
      frame ||= requestAnimationFrame(settle);
    };
    window.addEventListener('pointermove', point, { passive: true });
    return () => {
      window.removeEventListener('pointermove', point);
      cancelAnimationFrame(frame);
      state.x = 0;
      state.y = 0;
    };
  }, [level]);

  return (
    <span ref={root} className={`read-window ${className}`}>
      {src && (
        <span className="read-window-air" aria-hidden="true">
          <Image src={src} alt="" fill sizes="96px" />
        </span>
      )}
      <span className="read-window-trim" aria-hidden="true" />
      <span className="read-window-hole">
        <span ref={view} className="read-window-view">
          {src ? <Image src={src} alt={alt} fill priority={priority} sizes={sizes} /> : children}
        </span>
      </span>
    </span>
  );
}
