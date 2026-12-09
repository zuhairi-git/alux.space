# ALUX Worlds — World Engine

ALUX renders in one of five **worlds**, each a complete design language
(type, colour, geometry, surfaces, motion, loaders, atmosphere), on top of an
independent **appearance** (system / light / dark). Content, routes and
components are shared; only presentation changes.

| World | Inspired by | Appearances (default) | Type | Motion |
| :--- | :--- | :--- | :--- | :--- |
| Original | — (the ALUX identity) | light, dark (system) | Plus Jakarta Sans / Inter | clean, purposeful |
| Nebula | — (the pre-Worlds Cosmic theme) | dark | as before | existing cosmic motion |
| Multiverse | Spider-Verse | light, dark (dark) | Bangers / Rubik / Space Mono | expressive, stepped "on twos" |
| Hextech | Arcane | light, dark (dark) | Oxanium / Titillium Web | cinematic, magical |
| Trisolaris | 3 Body Problem (via CenterUX's three-body theme) | light, dark (dark) | Space Grotesk / Inter / IBM Plex Mono | orbital, calculated |

All art is original: no characters, logos or scenes from the inspirations.

## Architecture

```
src/worlds/
  types.ts         contracts (WorldDefinition, effects)
  registry.ts      the five world definitions — the single list
  bootstrap.ts     pre-paint inline script (generated from the registry)
  store.ts         world/appearance/ambient state outside React
  assets.ts        Asset Manager: per-world fonts + effect chunks, cached
  transitions.ts   Loading & Transition Engine (world, language, route)
  effects/         ambient effects, one lazily loaded chunk per world
src/context/WorldContext.tsx   React provider + useWorld()
src/context/ThemeContext.tsx   compatibility shim (useTheme still works)
src/components/worlds/         WorldAtmosphere, WorldLoader, WorldExplorer, WorldLayer
src/design-system/worlds/      engine.css + one stylesheet per world + explorer.css
```

**State.** `<html>` carries `data-world`, `data-appearance` (resolved),
`data-atmosphere`, `data-ambient` and the legacy `theme-light|dark|colorful`
class. The bootstrap script writes them before first paint, so there is no
flash of the wrong world. Preferences persist in `localStorage`
(`alux.world`, `alux.appearance`, `alux.ambient`) and sync across tabs.

**Migration.** The old `theme` key is read once: `colorful` → Nebula,
`light`/`dark` → Original with that appearance. New visitors get Original +
System (change `DEFAULT_WORLD` in `registry.ts`).

**Compatibility.** Nebula keeps the `theme-colorful` class, so the Cosmic
tokens in `tokens.css` and every `.theme-colorful …` rule apply unchanged.
`useTheme()` still returns `light|dark|colorful`.

## Design tokens

Layers: foundation (`tokens.css` `:root`) → semantic (`.theme-*`) → world
(`[data-world=x]`, `[data-world=x][data-appearance=y]`) → component hooks.
World stylesheets override the semantic and type tokens, then restyle shared
components through stable hook classes:

`.ds-btn(--variant)` `.ds-input` `.ds-badge` `.ds-dialog` `.ds-backdrop`
`.ds-tab` `.ds-toggle` `.ds-skeleton` `.surface-*` `.theme-card*`
`.editorial-kicker` `.alux-prose` `.search-trigger` `.back-to-top*`

Anything that looks like a button carries a `.ds-btn--*` hook, even a plain
`<a>` or `<Link>` (the hook has no base styles, so Original is unchanged), so
every world can restyle it. `.search-trigger` and `.back-to-top` have
defaults in `src/design-system/controls.css` (components layer).

Component rules use `:is(:root, .world-scope)[data-world='x'] .hook`, which
beats the `.theme-*` rules in `globals.css` and Tailwind utilities, and also
styles the World Explorer's live previews (a `.world-scope` element scopes a
world to itself). Worlds never change layout; only type, colour, surface,
geometry, motion and decoration. No component branches on a world id.

## Loading hierarchy

| Level | Where | Behaviour |
| :--- | :--- | :--- |
| World transition | `transitions.ts` `travelToWorld` | current world stays live while fonts/effects load; portal via View Transitions (overlay fallback); newest request wins |
| Language transition | `beginLanguageTransition` | destination prefetched at once; navigation committed once the veil covers, lifted after the new route paints; retry/stay on stall |
| Page | `src/app/loading.tsx` | world loader, fades in only after 200ms |
| Route | `RouteProgress` in `WorldLayer` | thin world-styled line, only if navigation takes >160ms |
| Skeleton | `Skeleton`, `SkeletonCard` | shapes, radius, fill and shimmer from the active world |
| Inline | `Button loading`, `BrandLoader` | the animated ALUX mark |

One loader everywhere: `AluxMark` (src/components/ui/AluxMark.tsx, motion in
src/design-system/loader.css) assembles its four shards, then loops a ripple
and a sweep of light. `BrandLoader` renders it at any size (with the ALUX
letters on splash and redirect screens), and every world loader puts it at
the centre of its own frame. Worlds tune it with `--alux-loop`,
`--alux-sheen` and `--alux-sheen-strength` in their token blocks.

Loaders are indeterminate (no invented percentages) and only appear after a
delay, so fast operations show nothing.

## Accessibility

- All world token pairs meet WCAG AA (text ≥ 4.5:1).
- Decoration stays out from behind text: Multiverse masks its atmosphere to
  the gutters beside the content column, and prints the footer halftone as a
  band above the text. Small headings and kickers carry no print shadow.
- `prefers-contrast: more` and forced colours remove the atmosphere in every
  world (and Multiverse's lettering shadows).
- Reduced motion: portals become a 160ms cross-fade; atmospheres draw one
  still frame; loaders and skeletons stop.
- WCAG 2.2.2: the World Explorer's "Ambient motion" switch pauses all looping
  decoration, persisted and applied before paint.
- The Explorer is a modal dialog with focus trap, arrow-key radiogroup,
  Escape to cancel/close and focus restored to its trigger; travel results
  are announced.

## Performance

- World CSS ships with the page (needed before paint to avoid a flash).
- World fonts use `preload: false` and are fetched only when a world uses
  them; `prepareWorld` loads them before the portal opens.
- Each ambient effect is its own chunk, loaded when its world is active,
  capped at 24–30fps, DPR ≤ 1.5, paused in background tabs, reduced on small
  or low-power devices, and disposed when the world is left.

## Adding a world

1. Add the id to `WorldId` and a definition to `registry.ts`.
2. Add `src/design-system/worlds/<id>.css` (tokens for each appearance,
   component rules, loader, skeleton, portal entrance/exit, preview motif)
   and import it in `worlds/index.css`.
3. Add a loader to `LOADERS` in `WorldLoader.tsx`.
4. Add `worlds.<id>.*` copy to every `src/locales/*/common.json`.
5. Optionally add `src/worlds/effects/<id>.ts`.

Then check every page in both appearances, in English and Arabic, with
reduced motion on.
