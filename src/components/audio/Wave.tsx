'use client';

import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { useGlobalAudio } from '@/context/AudioPlayerContext';
import { useMotionLevel } from '@/design-system/space/motion';
import { PER_SECOND, shapeOf, useLevels } from './levels';

const BARS = 128;
/** How many lines on each side of the present moment move with the voice. */
const REACH = 22;

/**
 * A recording as a row of thin lines on the wall: what has been heard has the accent. While it
 * plays, the lines around the present moment move with the voice, and so does the light behind
 * the cover (`light`). It stands still when nothing plays, and when motion is off.
 */
export default function Wave({ src, light }: { src: string; light?: RefObject<HTMLElement | null> }) {
  const { currentTrack, isPlaying, currentTime, duration, playbackRate } = useGlobalAudio();
  const motion = useMotionLevel();
  const levels = useLevels(src);
  const shape = useMemo(() => (levels ? shapeOf(levels, BARS) : Array.from({ length: BARS }, () => 0.02)), [levels]);
  const root = useRef<HTMLDivElement>(null);

  const loaded = currentTrack?.src === src && duration > 0;
  const heard = loaded ? (currentTime / duration) * BARS : 0;
  const moving = loaded && isPlaying && levels !== null && motion !== 'still';

  // The player tells the time four times a second. In between, the clock of the page does.
  const clock = useRef({ time: 0, at: 0, rate: 1 });
  useEffect(() => {
    clock.current = { time: currentTime, at: performance.now(), rate: playbackRate };
  }, [currentTime, playbackRate]);

  useEffect(() => {
    const bars = root.current?.children;
    if (!moving || !levels || !bars) return;
    const lamp = light?.current;
    let frame = 0;
    let loud = 0;
    let from = 0;
    let to = -1;
    const draw = (now: number) => {
      const { time, at, rate } = clock.current;
      const seconds = time + ((now - at) / 1000) * rate;
      loud += ((levels[Math.floor(seconds * PER_SECOND)] ?? 0) - loud) * 0.22;
      const present = (seconds / duration) * BARS;
      const first = Math.max(0, Math.floor(present - REACH));
      const last = Math.min(BARS - 1, Math.ceil(present + REACH));
      for (let index = Math.min(from, first); index <= Math.max(to, last); index += 1) {
        const away = Math.abs(index - present);
        const near = Math.max(0, 1 - away / REACH) ** 2;
        const swing = 0.62 + 0.38 * Math.sin(now / 95 - away * 0.95);
        const height = Math.min(1, shape[index] * (1 - near * 0.35) + near * swing * loud * 0.95);
        (bars[index] as HTMLElement).style.transform = `scaleY(${height.toFixed(3)})`;
      }
      from = first;
      to = last;
      if (lamp) {
        lamp.style.opacity = (0.5 + loud * 0.5).toFixed(3);
        lamp.style.transform = `scale(${(0.97 + loud * 0.09).toFixed(3)})`;
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      shape.forEach((height, index) => {
        (bars[index] as HTMLElement).style.transform = `scaleY(${height.toFixed(3)})`;
      });
      lamp?.style.removeProperty('opacity');
      lamp?.style.removeProperty('transform');
    };
  }, [duration, levels, light, moving, shape]);

  return (
    // Time runs from left to right in every language, like the player under it.
    <div ref={root} className="audio-wave" data-moving={moving || undefined} dir="ltr" aria-hidden="true">
      {shape.map((height, index) => (
        <span key={index} data-heard={index < heard || undefined} style={{ transform: `scaleY(${height.toFixed(3)})` }} />
      ))}
    </div>
  );
}
