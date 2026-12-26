'use client';

import { useCallback, useEffect, useState, type RefObject } from 'react';

/** Full screen for one element. `supported` is false until the browser says so. */
export function useFullscreen(root: RefObject<HTMLElement | null>) {
  const [supported, setSupported] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    setSupported(document.fullscreenEnabled === true);
    const onChange = () => setActive(document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, [root]);

  const toggle = useCallback(() => {
    if (!document.fullscreenEnabled) return;
    // A refusal leaves the page as it was, so there is nothing to undo.
    const change = document.fullscreenElement
      ? document.exitFullscreen()
      : root.current?.requestFullscreen();
    change?.catch(() => undefined);
  }, [root]);

  return { supported, active, toggle };
}
