'use client';

import { useEffect, useState, type RefObject } from 'react';
import { backgroundBehind, contrast, over, parseColor, type Rgba } from '@/utils/color-contrast';
import type { Ratios } from './audit';
import type { Spec } from './spec';

/** A colour from the spec as the browser resolves it inside `scope`. */
function resolve(scope: Element, value: string): Rgba | null {
  const probe = document.createElement('span');
  probe.hidden = true;
  probe.style.color = value;
  scope.appendChild(probe);
  const color = parseColor(getComputedStyle(probe).color);
  probe.remove();
  return color;
}

/**
 * The contrast of the three text pairs of a spec, in the theme the visitor
 * has on. `panel` is the previewed screen: the iOS surface is translucent, so
 * what is behind it counts too. Null before the first measurement.
 */
export function useContrast(spec: Spec, panel: RefObject<HTMLElement | null>): Ratios | null {
  const [ratios, setRatios] = useState<Ratios | null>(null);
  const { surface, textSecondary, sourceText, sourceSurface, accent, onAccent } = spec.colors;

  useEffect(() => {
    const measure = () => {
      const scope = panel.current;
      if (!scope) return;
      const [ground, secondary, source, pill, fillColor, label] = [
        surface,
        textSecondary,
        sourceText,
        sourceSurface,
        accent,
        onAccent,
      ].map((value) => resolve(scope, value));
      if (!ground || !secondary || !source || !pill || !fillColor || !label) return;
      const flat = over(ground, backgroundBehind(scope.parentElement));
      setRatios({
        secondary: contrast(secondary, flat),
        source: contrast(source, over(pill, flat)),
        action: contrast(label, over(fillColor, flat)),
      });
    };

    measure();
    // Themes and worlds are attributes on <html>; a new one means new colours.
    const observer = new MutationObserver(measure);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-world', 'data-appearance'],
    });
    // What is behind the panel fades to its new colour, so measure again once it has arrived.
    const arrived = (event: TransitionEvent) => {
      const faded = event.propertyName === 'background-color' && event.target instanceof Node;
      if (faded && (event.target as Node).contains(panel.current)) measure();
    };
    document.addEventListener('transitionend', arrived);
    return () => {
      observer.disconnect();
      document.removeEventListener('transitionend', arrived);
    };
  }, [panel, surface, textSecondary, sourceText, sourceSurface, accent, onAccent]);

  return ratios;
}
