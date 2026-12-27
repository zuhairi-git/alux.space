import { DEFAULT_WORLD, getWorld, supportsAppearance } from '@/worlds/registry';
import type { WorldId } from '@/worlds/types';

/**
 * Switches the page to light colours and returns a function that puts it back.
 *
 * Paper and Office files are light whatever the visitor is looking at. The
 * accents and surfaces are set on <html>, so the switch has to happen there:
 * for one synchronous read, or while the print window is open.
 */
export function enterLightScope(): () => void {
  const html = document.documentElement;
  const world = (html.dataset.world ?? DEFAULT_WORLD) as WorldId;
  const target = supportsAppearance(world, 'light') ? world : DEFAULT_WORLD;
  const before = {
    className: html.className,
    world: html.dataset.world,
    appearance: html.dataset.appearance,
    colorScheme: html.style.colorScheme,
  };
  if (before.appearance === 'light') return () => undefined;

  // Without this the old colours would still be fading out on the paper.
  const still = document.createElement('style');
  still.textContent = '*, *::before, *::after { transition: none !important; }';
  document.head.append(still);

  html.classList.remove('theme-dark', 'theme-colorful');
  html.classList.add(`theme-${getWorld(target).themeClass.light ?? 'light'}`);
  html.dataset.world = target;
  html.dataset.appearance = 'light';
  html.style.colorScheme = 'light';

  return () => {
    html.className = before.className;
    html.dataset.world = before.world;
    html.dataset.appearance = before.appearance;
    html.style.colorScheme = before.colorScheme;
    // Read once so the colours settle before transitions come back.
    void html.offsetHeight;
    still.remove();
  };
}
