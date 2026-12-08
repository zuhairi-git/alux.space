/**
 * Pre-paint world bootstrap.
 *
 * Runs as a blocking inline <script> in <head> (src/app/layout.tsx), before the
 * first paint, so a returning visitor never sees the wrong world, appearance or
 * a white flash. It:
 *   - reads `alux.world` / `alux.appearance`;
 *   - migrates the pre-Worlds `theme` key once (colorful → Nebula,
 *     light/dark → Original + that appearance);
 *   - resolves `system` against prefers-color-scheme and the world's support;
 *   - applies the ambient-motion pause (`data-ambient="paused"`);
 *   - writes `data-world`, `data-appearance`, `data-atmosphere`, the legacy
 *     `theme-*` class, `color-scheme` and <meta name="theme-color">;
 *   - leaves the result on `window.__ALUX_WORLD` for the runtime store.
 *
 * The world table is generated from the registry, so the two cannot drift.
 */

import { DEFAULT_APPEARANCE, DEFAULT_WORLD, STORAGE_KEYS, bootstrapTable } from './registry';

export function worldBootstrapScript(): string {
  const table = JSON.stringify(bootstrapTable());
  const keys = JSON.stringify(STORAGE_KEYS);
  return `(function(){var D=document.documentElement;try{var T=${table},K=${keys},s=window.localStorage,w=null,a=null;try{w=s.getItem(K.world);a=s.getItem(K.appearance)}catch(e){}
if(!T[w]){var l=null;try{l=s.getItem(K.legacyTheme)}catch(e){}if(l==='colorful'){w='nebula'}else if(l==='light'||l==='dark'){w='original';if(!a)a=l}}
if(!T[w])w=${JSON.stringify(DEFAULT_WORLD)};if(a!=='light'&&a!=='dark'&&a!=='system')a=${JSON.stringify(DEFAULT_APPEARANCE)};
var sys=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light',want=a==='system'?sys:a,e=T[w],r=e.a.indexOf(want)>-1?want:e.d;
D.classList.remove('theme-light','theme-dark','theme-colorful');D.classList.add('theme-'+e.c[r]);
D.setAttribute('data-world',w);D.setAttribute('data-appearance',r);if(e.x)D.setAttribute('data-atmosphere','on');else D.removeAttribute('data-atmosphere');D.style.colorScheme=r;
var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.setAttribute('name','theme-color');document.head.appendChild(m)}m.setAttribute('content',e.m[r]);
var am=null;try{am=s.getItem(K.ambient)}catch(e){}if(am==='paused')D.setAttribute('data-ambient','paused');
window.__ALUX_WORLD={world:w,appearance:a,resolved:r};}catch(err){D.classList.add('theme-light');D.setAttribute('data-world','original');D.setAttribute('data-appearance','light')}})()`;
}
