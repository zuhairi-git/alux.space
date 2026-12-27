import { useEffect, useState } from 'react';

/**
 * How loud a recording is, eight times a second, from 0 to 1. The numbers are measured
 * beforehand (scripts/audio-levels.js), one file for each recording: public/audio/levels.
 */
export const PER_SECOND = 8;
const LOUDEST = 35;

const known = new Map<string, Promise<readonly number[]>>();

function load(src: string) {
  const name = src.split('/').pop()?.replace(/\.\w+$/, '');
  const found =
    known.get(src) ??
    fetch(`/audio/levels/${name}.txt`)
      .then((response) => (response.ok ? response.text() : ''))
      .then((text) => Array.from(text.trim(), (letter) => parseInt(letter, 36) / LOUDEST))
      .catch(() => []);
  known.set(src, found);
  return found;
}

/** The levels of a recording, or null until they are there. */
export function useLevels(src: string) {
  const [levels, setLevels] = useState<{ src: string; values: readonly number[] } | null>(null);
  useEffect(() => {
    let here = true;
    void load(src).then((values) => here && values.length > 0 && setLevels({ src, values }));
    return () => {
      here = false;
    };
  }, [src]);
  return levels?.src === src ? levels.values : null;
}

/** The whole recording as `count` heights between 0 and 1. */
export function shapeOf(levels: readonly number[], count: number) {
  const step = levels.length / count;
  const means = Array.from({ length: count }, (_, index) => {
    const part = levels.slice(Math.floor(index * step), Math.max(Math.floor(index * step) + 1, Math.floor((index + 1) * step)));
    return part.reduce((sum, value) => sum + value, 0) / part.length;
  });
  const low = Math.min(...means);
  const high = Math.max(...means);
  return means.map((mean) => 0.14 + 0.6 * ((mean - low) / (high - low || 1)));
}
