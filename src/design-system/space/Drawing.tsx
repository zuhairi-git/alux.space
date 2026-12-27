'use client';

import { useEffect, useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react';
import { useWorld } from '@/context/WorldContext';
import { hang, type Look, type View } from '@/scenery/engine';
import { resolveAppearance } from '@/worlds/registry';
import type { WorldId } from '@/worlds/types';
import './space.css';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export type DrawingHandle = { redraw: () => void };

/** How often each world is drawn, in milliseconds. The comic moves twelve times a second, as if by hand; the painting twice as often. */
const PACE: Record<WorldId, number> = { original: 33, nebula: 33, multiverse: 83, hextech: 41, trisolaris: 33 };
/** The most points of a view. */
const POINTS = { large: 1_700_000, small: 420_000 } as const;

/**
 * A view of a world, drawn live by its shader. It fills the box it is in, and rests when that is
 * off the screen, or for whoever wants no motion. Until the first drawing you see what is behind it.
 */
export default function Drawing({ world: shown, look, size = 'large', ref }: { world?: WorldId; look: View['look']; size?: keyof typeof POINTS; ref?: Ref<DrawingHandle> }) {
  const { world: here, resolvedAppearance } = useWorld();
  const world = shown ?? here;
  const appearance = resolveAppearance(world, resolvedAppearance, false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hung = useRef<ReturnType<typeof hang>>(undefined);
  const latest = useRef(look);
  useBrowserLayoutEffect(() => {
    latest.current = look;
    hung.current?.redraw();
  }, [look]);
  useImperativeHandle(ref, () => ({ redraw: () => hung.current?.redraw() }), []);
  useBrowserLayoutEffect(() => {
    if (!canvas.current) return;
    const view = hang({ canvas: canvas.current, world, appearance, look: (width, height) => latest.current(width, height), every: PACE[world] * (size === 'small' ? 1.5 : 1), points: POINTS[size] });
    hung.current = view;
    return () => view.remove();
  }, [world, appearance, size]);
  return <canvas ref={canvas} className="drawing" width="1" height="1" aria-hidden="true" />;
}

export type { Look };
