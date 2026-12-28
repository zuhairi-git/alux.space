# ALUX Worlds

ALUX renders in one of four **worlds**. A world is one playable idea about how
Ali works, drawn in code, with its own colours, typefaces and motion.
Independent of it is the **appearance** (system / light / dark). Content,
routes, layout and components are the same in all of them.

| World | Inspired by | Appearances | Its idea |
| :--- | :--- | :--- | :--- |
| Original | (the ALUX identity) | light, dark | a crowded screen that is cleared up |
| Nebula | (the earlier Cosmic theme) | dark | many voices that find an order |
| Multiverse | Spider-Verse | light, dark | one thought in any appearance |
| Trisolaris | 3 Body Problem | light, dark | people, business and technology in balance |

All art is original: no characters, logos or scenes from the inspirations.
There are no backgrounds. A graphic is the content, or it is not there.

## Where things are

```
src/worlds/
  types.ts         contracts (WorldDefinition)
  registry.ts      the four definitions, the single list
  bootstrap.ts     inline script that runs before the first paint
  store.ts         world, appearance and ambient state outside React
  assets.ts        fonts and idea of a world, loaded on demand and cached
  transitions.ts   changing world, language and route
src/ideas/                     the ideas: a Stage to play with, a small sketch, the words
src/context/WorldContext.tsx   provider and useWorld()
src/components/worlds/         WorldExplorer (the chooser), WorldChoice, WorldLoader, WorldLayer
src/design-system/worlds/      scenes.css (all colours), engine.css, explorer.css, one file per world
```

**State.** `<html>` carries `data-world`, `data-appearance` (resolved),
`data-ambient`, `data-motion` and the older `theme-light|dark|colorful` class.
They are there before the first paint, so no page flashes in the wrong world.
Preferences are in `localStorage` (`alux.world`, `alux.appearance`,
`alux.ambient`, `alux.motion`) and follow in other tabs.

**Colours.** Every colour of a world is a `--sc-*` value in `scenes.css`.
`tokens.css` turns them into the names the components use. Any element with
`data-world` and `data-appearance` shows another world inside the page.

## Ideas

`<Idea words direction />` shows the idea of the current world, with its title
and a hint. `<Sketch world? />` draws the finished idea small and silent and
fills its box. `load.ts` fetches only the idea that is shown. An idea draws only
while it is on the screen and something moves, and shows its result at once
without motion.

## Changing

| What | Where | Behaviour |
| :--- | :--- | :--- |
| World | `travelToWorld` | the current world stays live while fonts and idea load; the new one then grows from the picture that was chosen (View Transitions, a plain fade where there are none); the newest request wins |
| Language | `beginLanguageTransition` | the page is fetched at once, changed under a plain veil, and shown after it has painted; retry or stay when it stalls |
| Route | `RouteProgress` in `WorldLayer` | a thin line, only when it takes longer than 160ms |

There is no `loading.tsx` on purpose: it wraps the whole page, so a finished page gave way to
the loader whenever its own script came later than the shared one.

Loaders never show an invented percentage. `AluxMark` is at the centre of all
of them.

## Accessibility

- Text has at least 4.5:1 in every world and light. `/design/colors` measures it.
- Reduced motion, or the motion switch: a world changes with a short fade, and
  loaders and ideas stand still.
- The chooser is a modal dialog: the focus stays inside, arrow keys, Home and
  End go from world to world, Escape cancels or closes, and the focus returns.
  The world you are in is marked in words and with `aria-current`.

## Adding a world

1. Its id in `types.ts` and a definition in `registry.ts`.
2. Its colours in `scenes.css`, its typefaces and motion in
   `src/design-system/worlds/<id>.css`, imported in `worlds/index.css`.
3. Its idea in `src/ideas/<id>/`, listed in `load.ts`, with its words in every
   language.
4. Its loader in `WorldLoader.tsx`.
5. `worlds.<id>.*` in every `src/locales/*/common.json`.

Then check every page in both appearances, in English and Arabic, and with
motion off.
