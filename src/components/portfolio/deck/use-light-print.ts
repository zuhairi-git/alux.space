'use client';

import { useEffect } from 'react';
import { enterLightScope } from './export/light-scope';

/** Prints the deck in light colours, however printing was started. */
export function useLightPrint() {
  useEffect(() => {
    let leave: (() => void) | null = null;
    const before = () => {
      leave ??= enterLightScope();
    };
    const after = () => {
      leave?.();
      leave = null;
    };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
      after();
    };
  }, []);
}
