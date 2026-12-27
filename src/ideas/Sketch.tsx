'use client';

import { useEffect, useRef } from 'react';
import { useWorld } from '@/context/WorldContext';
import type { WorldId } from '@/worlds/types';
import type { Draw } from './types';
import { useIdea } from './useIdea';
import { useStage } from './useStage';
import './ideas.css';

/** The idea of a world as a small drawing. It fills its box, says nothing and takes no pointer. */
export default function Sketch({ world: shown }: { world?: WorldId }) {
  const { world: here } = useWorld();
  const world = shown ?? here;
  const idea = useIdea(world);
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useRef<Draw | null>(null);
  const wake = useStage(canvas, (frame) => draw.current?.(frame));
  useEffect(() => {
    draw.current = idea?.sketch() ?? null;
    wake();
  }, [idea, wake]);
  return <canvas ref={canvas} className="idea-sketch" aria-hidden="true" />;
}
