# Design system: conventions

The rules behind the look of alux.space and of the code that makes it. The same
rules, with live samples and values read from the browser, are on `/design`.

## The look

Light paper, near-black ink, thin rules and one yellow highlighter.

| | Light | Dark |
|---|---|---|
| Paper, `--background` | #FCFCFB | #101010 |
| Ink, `--foreground` | #101010 | #F4F4F0 |
| Quiet text, `--muted-foreground` | #5A5A57 | #ABABA5 |
| Fill, `--fill` | #E7E7E3 | #2A2A28 |
| Highlighter, `--mark` | #FFE83D | #FFE83D |
| Ink on the highlighter, `--mark-ink` | #101010 | #101010 |

- **The highlighter means something.** It marks who, the outcome, the decision,
  the open row or the current item, once in a group. It is never decoration.
- **Rules, not boxes.** Lines and space separate things. No cards, tiles or
  pills, and no box inside a box.
- **Square and flat.** No rounded corners, shadows, gradients, blur or glow. The
  frames of the prototypes are the exception: they show products.
- **Two weights**, 400 and 600. Nothing under 14px. No capitals for decoration
  and no numbers in front of headings.
- **Links look like links**: ink, 600, underlined.
- **Status is a word**, not a colour. Red is for an error only.
- **44px** is the smallest target of a button, a tab or a menu entry.
- **Motion** happens on arrival or as an answer, and never under
  `prefers-reduced-motion`.

## Where things are

| File | What it holds |
|---|---|
| `tokens.css` | Every value: colour, type, space, lines, motion |
| `typography.css` | Type roles, rules, links and the highlighter, as classes |
| `tokens.ts` | The motion values as numbers, for Framer Motion |
| `controls.css`, `index-rows.css`, `loader.css`, `previews.css` | Styles of single components |
| `worlds/original.css` | What only the default look needs |
| `worlds/base.css` | Corners, shadows, accent and type for the other worlds and the app prototypes |
| `worlds/<name>.css` | One world each |
| `projects.css` | The accent of a project, in the worlds that show one |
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

IBM Plex Sans sets everything, IBM Plex Sans Arabic the Arabic and Persian
pages, and IBM Plex Mono code and ids. A component asks for a role, never for a
typeface.

A role sets the size, line height, tracking and weight together, so a size never
travels alone:

- Pages: `type-title`, `type-statement`, `type-display`, `type-h1` to `type-h4`,
  `type-lead`, `type-reading`, `type-body`, `type-body-sm`, `type-caption`,
  `type-micro`, `type-kicker`, `type-metric`. The large ones grow with the
  window, from 390 to 1440px.
- Tools and forms: `type-ui-title`, `type-ui-heading`, `type-ui-body`,
  `type-ui-label`, `type-ui-meta`, `type-ui-data`, `type-ui-metric`. Fixed.

`<Text>` and `<Heading>` set the same roles. `<Heading>` keeps the outline level
apart from the size. Long text goes inside `<Prose>`.

## The highlighter

| Use | For |
|---|---|
| `<Mark>` | A phrase. `animate` draws it once, on arrival |
| `marked('I turned ==11 roadmaps into one==.')` | A phrase inside a string, also in translations |
| `stripMarks(text)` | The same string where only plain text fits: metadata, `aria-label` |
| `.mark-sweep` | A word that is current (`aria-current`, `aria-pressed`, `aria-selected`) or under the pointer |
| `.mark-fill` | A whole row that is open or chosen |

Text on the highlighter is always `--mark-ink`, also in dark.

## Layout

- `px-page` is the margin of the page, `-mx-page` reaches back to its edge.
- `rule-t`, `rule-t-strong`, `rule-b` and `rule-b-strong` draw a line of 1 or 3px.
  `ruled-list` puts one between the items of a list.
- `pt-section` is the space before a section.
- Three things are columns under a rule. Anything else is a list of rows.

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
