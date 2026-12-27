# Design system: conventions

The rules behind the look of alux.space and of the code that makes it. The same
rules, with live samples and values read from the browser, are on `/design`.

## The look

One plain page in the colours of a world, with words, pictures and one accent.

- **No backgrounds.** A graphic is the content, or it is not there. Nothing is
  drawn behind words.
- **Pictures in the flow**, in a plain rectangle beside or under the words.
- **One accent.** It marks the one thing that matters now: a word, the current
  item, the main button.
- **Few lines, no boxes.** Room separates things. No cards, panels, tiles or
  pills. The frames of the prototypes are the exception: they show products.
- **Flat.** No shadows, glows or gradients for the look of it. Only what opens
  over the page has a shadow.
- **Links look like links**: a line under the words, or an arrow after them.
- **Status is a word.** The colour helps to find it and never says it alone.
- **44px** is the smallest target. Nothing is set under 14px.
- **Motion** is an answer to the visitor, and there is none while `data-motion`
  is `still`.

The four worlds are described in [WORLD_ENGINE.md](../docs/WORLD_ENGINE.md).

## Where things are

| File | What it holds |
|---|---|
| `worlds/scenes.css` | Every colour of the four worlds, in light and in dark |
| `tokens.css` | The colours by role, type, space, lines, motion |
| `worlds/<name>.css` | The typefaces, corners and motion of one world. Original has its own in `tokens.css` |
| `worlds/engine.css`, `worlds/explorer.css` | Changing world or language, loaders; the chooser |
| `worlds/base.css` | The look of the app prototypes, the same in every world |
| `typography.css` | Type roles, hairlines, links and emphasis, as classes |
| `controls.css`, `header.css`, `footer.css`, `loader.css`, `previews.css`, `cursors.css` | Styles of single parts |
| `projects.css` | The accent of a project |
| `space/` | The three levels of motion |
| `tokens.ts` | The motion values as numbers, for Framer Motion |
| `components.ts` | The component reference shown on `/design` |
| `index.ts` | What `@/design-system` exports |

## Values

Write a token, or a class that resolves to one. Never a raw value.

| Where | Write | Not |
|---|---|---|
| Classes | `bg-background`, `text-quiet`, `bg-fill` | `bg-white`, `bg-[#fff]` |
| Type | `type-body`, `<Heading level={2}>` | `text-[17px]`, `font-black`, `uppercase` |
| Inline styles | `var(--space-4)` | `16px` |
| Sides | `ms-4`, `pe-6`, `start-0`, `text-start` | `ml-4`, `pr-6`, `left-0`, `text-left` |
| Framer Motion | `transition.enter` | `{ duration: 0.5 }` |

## Type

In Original, Hedvig Letters Serif sets titles and Schibsted Grotesk the text,
Markazi Text and Vazirmatn do the same in Arabic and Persian, and IBM Plex Mono
sets code. The other worlds bring their own. A component asks for a role, never
for a typeface.

A role sets the size, line height, tracking and weight together, so a size never
travels alone:

- Pages: `type-title`, `type-statement`, `type-display`, `type-h1` to `type-h4`,
  `type-lead`, `type-reading`, `type-body`, `type-body-sm`, `type-caption`,
  `type-micro`, `type-kicker`, `type-metric`. The large ones grow with the
  window.
- Tools and forms: `type-ui-title`, `type-ui-heading`, `type-ui-body`,
  `type-ui-label`, `type-ui-meta`, `type-ui-data`, `type-ui-metric`. Fixed.

`<Text>` and `<Heading>` set the same roles. `<Heading>` keeps the outline level
apart from the size. Long text goes inside `<Prose>`.

## Emphasis

What matters in a line takes the accent colour. Nothing lies behind it.

| Use | For |
|---|---|
| `<Mark>` | A phrase. With `animate` the colour comes up once, on arrival |
| `marked('I turned ==11 roadmaps into one==.')` | A phrase inside a string, also in translations |
| `stripMarks(text)` | The same string where only plain text fits: metadata, `aria-label` |
| `.mark-sweep` | The words of a link or a choice. A line runs out under them when they are pointed at or current |
| `.mark-fill` | A whole row that is a choice. Open or chosen, its words take the accent |

## Layout

- `px-page` is the margin of the page, `-mx-page` reaches back to its edge.
- `rule-t` and `rule-b` draw a quiet hairline, `rule-t-strong` and
  `rule-b-strong` a clearer one. `ruled-list` puts one above every item.
- `pt-section` is the space before a section.

## Components

Use the shared component where there is one. `Button`, `Input` and `Select` take
the place of the raw elements; a link that looks like a button uses
`getButtonClassName()`.

- Components are PascalCase (`ChapterDivider.tsx`), hooks and functions camelCase
  (`useTranslations.ts`), addresses kebab-case (`case-study-kit`).
- A component stays on the server unless it needs state, an effect or a handler.
- A component never asks which world or appearance is on. It reads tokens, and
  the tokens change.
- Text comes from the caller, in all eight languages of the site: en, fi, ar, fa,
  sv, de, es, da.

## Lint

`npm run lint` checks four rules of our own, all errors, in `src/components` and
`src/app`. Their code is in `eslint-rules`.

| Rule | Finds | Not checked |
|---|---|---|
| `no-hardcoded-colors` | A colour written as a hex value | App prototypes |
| `no-raw-html-elements` | `<button>`, `<input>`, `<select>` by hand | `src/components/ui`, app prototypes, `/design` |
| `no-arbitrary-type` | A size in brackets, a weight above bold, a typeface by name | The studio around the app prototypes |
| `no-physical-css` | Classes that name a side, such as `ml-4` | The phone frame, `Tooltip` |

If a line has a good reason to break a rule, switch it off for that line and
write the reason beside it:

```tsx
// eslint-disable-next-line design-system/no-raw-html-elements -- a plain word, not a button shape
```
