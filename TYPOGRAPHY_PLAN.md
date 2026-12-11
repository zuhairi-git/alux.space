# ALUX Typography Plan — all worlds

> **Status (11 Dec 2026):** Phase 0 is built and waiting for review, not committed: the specimen at `/design/typography` now covers every world and language and measures what it shows, and the snapshot script takes worlds and languages. It settled the ten open checks (Appendix A) and found nine problems the plan did not know about (§11), which bring two new decisions (D12, D13). No CSS, token or font has changed yet. The eleven decisions in §9 were accepted as recommended on 11 Dec 2026. Each numbered section ends with an approval line so it can be accepted, changed or rejected on its own.
>
> **Companion to** [REDESIGN_STRATEGY.md](REDESIGN_STRATEGY.md) §3 (the base type system) and [src/docs/WORLD_ENGINE.md](src/docs/WORLD_ENGINE.md) (how worlds work). Neither of those documents covers typography per world; this one does.

## 0. The priority order

1. **Design character leads.** Each world is a complete design language and its typefaces are a large part of that. A world is never flattened to "safe" type to make an accessibility number easier.
2. **Accessibility is a close, non-negotiable second.** It is not optional and it is not traded away; it decides *how* the design intent is delivered.

Where the two pull apart, the rule for this plan is:

- keep the design intent (the face, the lettering, the engraved caps, the tight tracking);
- then pick the most accessible way to deliver it (limit where the display face is used, raise a size, darken one colour, add a non-colour cue);
- and write the case down, world by world, with the number that caused it.

So every conflict below has three parts: **the tension**, **the decision**, **the mitigation**. Nothing is resolved by "use Inter everywhere".

What accessibility means in numbers here (WCAG 2.2 AA unless stated):

| Rule | Threshold |
| :--- | :--- |
| Text contrast | 4.5:1; 3:1 only for text of 24 px and up (or 18.66 px bold and up) |
| Smallest text | 12 px Latin, 13 px Arabic (already the rule in `src/design-system/tokens.css` §3) |
| Focus ring and link underline | 3:1 against what is next to them |
| Zoom | readable and usable at 200%, no horizontal scroll at 320 px wide |
| User settings | browser font size and text-spacing overrides must keep working |

**How the numbers in this plan were produced.** Contrast ratios are computed from the hex values in the world stylesheets with the WCAG formula. Font metrics (x-height, average letter width, fallback size-adjust) come from the metrics table that ships with the installed Next.js 15.3 (`node_modules/next/dist/server/capsize-font-metrics.json`) and from `next/font`'s own `calculateSizeAdjustValues`. Weights and subsets come from `next/font`'s `font-data.json`. Anything that could not be measured without rendering was marked **to verify** and collected for Phase 0; all of it is now settled, with the results in Appendix A and §11.

☐ Section 0 approved

---

## 1. How typography is set up today

### 1.1 Worlds that exist

From `src/worlds/registry.ts` (`WORLDS`) and `src/worlds/types.ts` (`WorldId`). There are five; nothing else is planned for here.

| World | Appearances (default) | Inspiration | World faces to load (`fonts` in the registry) |
| :--- | :--- | :--- | :--- |
| **Original** | light, dark (light) | the ALUX identity | none, uses the base faces |
| **Nebula** | dark only | the pre-Worlds "Cosmic Aurora" theme | none, uses the base faces |
| **Multiverse** | light, dark (dark) | Spider-Verse | Bangers 400, Rubik 400 and 700, Space Mono 700; Arabic: Lalezar 400, Rubik 400 |
| **Hextech** | light, dark (dark) | Arcane | Oxanium 600, Titillium Web 400 and 600; Arabic: Reem Kufi 600 |
| **Trisolaris** | light, dark (dark) | 3 Body Problem | Space Grotesk 600, IBM Plex Mono 500 |

### 1.2 Roles

`src/design-system/tokens.css` §3 defines four faces and a set of role variables on top of them:

- Faces: `--font-display` (Plus Jakarta Sans), `--font-text` (Inter), `--font-mono` (JetBrains Mono), `--font-arabic` (IBM Plex Sans Arabic), plus `--font-reading` (an alias of text, reserved for prose).
- Roles: `--font-heading`, `--font-body`, `--font-kicker`, `--font-sans`. Under `:root:lang(ar)` and `[lang='ar']` all of them switch to `--font-arabic` as a set.
- A world changes type by overriding the **role** variables (and `--font-mono` in two worlds) in `src/design-system/worlds/<world>.css`. It never overrides `--font-display` or `--font-text`. Multiverse adds one role of its own, `--font-subheading`.
- `src/design-system/typography.css` turns the tokens into one utility per role (`type-display` … `type-ui-metric`), so a size always travels with its line height, tracking and weight. `<Text>`, `<Heading>` and `<Prose>` (`src/components/ui`) apply them.

Consequence worth knowing: the Tailwind classes `font-display` and `font-text` (`tailwind.config.js`) point at the base faces and ignore the active world. They are used once each in `.tsx` files today, so this is a rule to keep, not a problem to fix: **components ask for a role, never a face.**

### 1.3 The base scale (what every world starts from)

From `src/design-system/tokens.css` §3. Fluid sizes run from a 375 px to a 1440 px window.

| Role | Size (px) | Line | Tracking | Weight | Family role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| display | 40 → 72 | 1.04 | −0.035em | 700 | heading |
| h1 | 32 → 48 | 1.1 | −0.03em | 700 | heading |
| h2 | 24 → 32 | 1.18 | −0.02em | 600 | heading |
| h3 | 20 → 24 | 1.25 | −0.015em | 600 | heading |
| h4 | 18 | 1.35 | −0.01em | 600 | heading |
| lead | 18 → 20 | 1.5 | 0 | 400 | body |
| reading | 17 → 19 | 1.7 | 0 | 400 | reading |
| body | 16 | 1.6 | 0 | 400 | body |
| body-sm | 14 | 1.5 | 0 | 400 | body |
| caption | 13 | 1.45 | +0.005em | 400 | body |
| micro | 12 (the floor) | 1.35 | +0.01em | 500 | body |
| kicker | 12 | 1.3 | +0.12em, uppercase | 500 | kicker (mono) |
| metric | 28 → 40 | 1 | −0.02em | 600 | body, tabular |

Interface scale (fixed): ui-title 20/1.4/600, ui-heading 16/1.5/600, ui-body 14/1.43/400, ui-label 13/1.385/500, ui-meta 12/1.334/400, ui-data 13/1.385/500 mono, ui-metric 28/1.143/600.

Measure: reading 52ch, lead 42ch, card 34ch (the tokens comment says 52ch is about 66 characters in Inter). Arabic reading is 50ch. No world overrides the measure.

Arabic has its own values in the same file: no tracking, no uppercase, looser lines (body 1.75, reading 1.85), small sizes one step up (body 17, body-sm 15, caption 14, micro and kicker 13).

### 1.4 Faces loaded

From `src/app/layout.tsx`, with what each family actually offers (`next/font` `font-data.json`) and its metrics.

| Face | Loaded as | Preload | Weights loaded | Family has | Italic loaded | Arabic | x-height | Avg letter width |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Plus Jakarta Sans | base display | **yes** | variable 200–800 | 200–800 | no | no | 0.536 | 0.468em |
| Inter | base text | **yes** | variable 100–900, `opsz` | 100–900 | no | no | 0.546 | 0.478em |
| JetBrains Mono | base mono | no | variable 100–800 | 100–800 | no | no | 0.550 | 0.600em |
| IBM Plex Sans Arabic | base Arabic | no | 400, 500, 600, 700 | 100–**700** | (none exists) | yes | 0.516 | 0.451em |
| Bangers | Multiverse display | no | 400 | **400 only** | (none exists) | no | 0.721 (caps only) | 0.367em |
| Rubik | Multiverse text | no | variable 300–900 | 300–900 | no | yes | 0.520 | 0.468em |
| Space Mono | Multiverse mono | no | 400, 700 | **400, 700 only** | no | no | 0.496 | 0.612em |
| Lalezar | Multiverse Arabic display | no | 400 | **400 only** | (none exists) | yes | n/a | n/a |
| Oxanium | Hextech display | no | variable 200–800 | 200–800 | (none exists) | no | 0.515 | 0.463em |
| Titillium Web | Hextech text | no | 400, 600, 700 | 200, 300, 400, 600, 700, 900 (**no 500**) | no | no | 0.500 | 0.421em |
| Reem Kufi | Hextech Arabic display | no | variable 400–700 | 400–700 | (none exists) | yes | n/a | n/a |
| Space Grotesk | Trisolaris display | no | variable 300–700 | 300–700 | (none exists) | no | 0.486 | 0.489em |
| IBM Plex Mono | Trisolaris mono | no | 400, 500 | 100–700 | no | no | 0.516 | 0.600em |

Three facts from this table drive several decisions later:

- **No italic is loaded for any face.** Every `<em>` on the site is a slanted regular drawn by the browser. There are 9 italic/`<em>`/`<cite>` uses in `.tsx` files today.
- **Several faces cannot give the weight a role asks for.** Titillium Web has no 500; Space Mono has only 400 and 700; Bangers and Lalezar have one weight; IBM Plex Sans Arabic stops at 700.
- **`subsets` in `layout.tsx` only chooses what is preloaded.** Every subset a family has is still served through `unicode-range`. Checked in the last export: IBM Plex Sans Arabic is declared with `subsets: ['arabic']`, and the built CSS still contains its Latin and Latin-extended ranges. So "glyph coverage" below means what the family has, not what `layout.tsx` lists.

### 1.5 Loading

- **Preloaded on every page:** Plus Jakarta Sans and Inter (Latin). `scripts/inject-font-preloads.js` adds the preload links when a Windows build leaves them out. Checked in a fresh export (Phase 0, V8): every page carries three font preloads, the two above and Roboto Flex, the 85 KB Android prototype face, which should not be on any page but the Android ones (§11, F6).
- **On demand:** JetBrains Mono, IBM Plex Sans Arabic and all nine world faces (`preload: false`, `display: 'swap'`).
- **World switch:** `prepareWorld` in `src/worlds/assets.ts` calls `document.fonts.load` for the destination's `fonts` list and its effect module, and the portal waits for them (4 s timeout; the world still opens if a font is late). Hover or focus on a world in the Explorer prefetches it (`prefetchWorld`, skipped on Save-Data).
- **Returning visitor in a non-default world:** `src/worlds/bootstrap.ts` writes `data-world` before first paint, but nothing preloads that world's faces. They arrive through normal CSS font matching and swap in after first paint.

### 1.6 The specimen page

`src/app/design/typography/page.tsx` shows every role with the computed size/line/weight/tracking printed beside it, in English, Finnish and Arabic. Gaps against this plan:

- It renders in whichever world is active; there is no side-by-side view of all five.
- Its "Families" block is hard-coded to the four base faces, so it is wrong in Multiverse, Hextech and Trisolaris.
- It covers 3 of the 7 locales (`src/i18n.ts` ships en, fi, ar, sv, de, es, da).
- It does not print characters per line, which strategy §3.9 asked for, and its copy has a typo ("(52 ch)aracters (60 in Arabic)"; the token is 50ch).
- `scripts/visual-snapshots.js` has no world, theme or locale dimension.

Phase 0 closed all five gaps (§10, Phase 0).

☐ Section 1 approved as an accurate description of today

---

## 2. Original

### 2.1 Character and faces

Editorial calm: a confident geometric display over a neutral, highly legible text face. This is the reference world; every other world is a departure from it.

| Role | Face | Arabic |
| :--- | :--- | :--- |
| Display / headings | Plus Jakarta Sans | IBM Plex Sans Arabic |
| Text / UI / reading | Inter (optical size on, `cv02 cv03 cv04 cv11`) | IBM Plex Sans Arabic |
| Mono / kicker | JetBrains Mono | kicker becomes Plex Arabic; code stays JetBrains Mono, left to right |

Source: `tokens.css` §3; `src/design-system/worlds/original.css` adds only a loader and a preview motif.

### 2.2 Scale

The base scale in §1.3, unchanged. Weights used: 400, 500, 600, 700, all available.

### 2.3 Where design and accessibility pull apart

Text colours on Original's surfaces (`tokens.css` `.theme-light`, `.theme-dark`):

| Text | Light: canvas `#FAF9F6` / surface-1 / surface-2 | Dark: canvas `#090B0E` / surface-1 / surface-2 |
| :--- | :--- | :--- |
| foreground | 16.96 / 17.85 / 16.07 | 17.99 / 16.70 / 15.46 |
| muted-foreground | 7.18 / 7.56 / 6.80 | 7.76 / 7.21 / 6.67 |
| primary (kicker, links) | 5.97 / 6.29 / 5.66 | 10.25 / 9.52 / 8.81 |
| text-subtle | **2.41 / 2.54 / 2.29** | 7.76 / 7.21 / 6.67 |

| # | Tension | Decision | Mitigation |
| :--- | :--- | :--- | :--- |
| O1 | The primary button label is white at 14 px on `--btn-primary-bg`: indigo-500 in light (**4.47:1**) and emerald-600 in dark (**3.77:1**). Both are under 4.5. | Keep the white label and the brand hues. | Move the fill one step darker: indigo-600 (6.29:1) in light, emerald-700 (5.48:1) in dark. This is a colour change made for text (decision D8, accepted). |
| O2 | `--text-subtle` in light is 2.41:1. The tokens file already calls it "decorative only". | Keep the token; it gives a real third tier of emphasis. | Rule: never for text that carries information. Phase 0 (V10): no page uses it today; it appears only on the `/design` reference and in `tokens.ts`, so the rule guards future use. |
| O3 | Display is set at line height 1.04 with −0.035em tracking. Finnish, Swedish, German and Danish capitals carry marks above the cap height (Ä Ö Å Ü), which can touch the line above when a heading wraps. | Keep the tight setting; it is the voice. | Measured (V1): the tallest accented capitals rise 76px at display (72px, line 74.9px), 1.1px into the line above; h1 and h2 clear by 1.8px and 3.8px. So raise display only, to about 1.1, in the languages with accented capitals (fi, sv, de, da, es), not in English. |
| O4 | Links in running text differ from body text by colour only at 2.84:1 (light) and 1.75:1 (dark), under the 3:1 needed for colour alone. | Keep the link colours. | The underline is the cue, and `.alux-prose a` already has one (`typography.css`). Make "underlined in running text" a rule in every world (§7.3). |
| O5 | There is no global `:focus-visible` style for Original or Nebula; `globals.css` has none, and the other three worlds define their own. Focus depends on the browser default and per-component classes. | Original should have a designed ring like the others. | Add a base ring in the primary colour (2 px, 2 px offset): 5.97:1 light, 10.25:1 dark (decision D10). |

### 2.4 Multilingual

- **Coverage:** Plus Jakarta Sans, Inter and JetBrains Mono all have Latin and Latin-extended; none has Arabic. Every letter the seven locales use (ä ö å ü ß ø æ ñ á é í ó ú ¿ ¡) is in the basic Latin subset that is preloaded.
- **Arabic:** all roles resolve to IBM Plex Sans Arabic. Display and h1 are 700, the heaviest the family has; nothing asks for more. `font-synthesis: none` is already set for Arabic (`typography.css`), so no fake bold.
- **Latin inside Arabic:** `--font-arabic` lists Plex Arabic first, and that family includes Latin letters. So product names and numbers inside Arabic text are drawn in IBM Plex Sans, not Inter. Strategy §3.6 expected Inter. The pairing is arguably better as it is (same designer, same proportions); it only needs to be a decision rather than an accident (decision D6).
- **Long compounds:** see §7.5; the issue is the same in every world.

### 2.5 Loading

Nothing to load beyond the base faces. Fallbacks are already metric-matched by `next/font` and named in the stacks (`'Plus Jakarta Sans Fallback'` at 104.98%, `'Inter Fallback'` at 107.12%, `'JetBrains Mono Fallback'` at 134.59%), so the swap from fallback to web font does not move the layout.

☐ Section 2 approved

---

## 3. Nebula

### 3.1 Character and faces

A night sky: the same typography as Original, on deep indigo with violet light. `src/design-system/worlds/nebula.css` states that Nebula is carried over unchanged and must not be restyled there; its tokens are the `.theme-colorful` block in `tokens.css`, and the registry lists no fonts.

| Role | Face | Arabic |
| :--- | :--- | :--- |
| Display / headings | Plus Jakarta Sans | IBM Plex Sans Arabic |
| Text / UI / reading | Inter | IBM Plex Sans Arabic |
| Mono / kicker | JetBrains Mono | Plex Arabic for the kicker |

### 3.2 Scale

The base scale, unchanged.

Nebula is the one world whose identity is colour and atmosphere only. Typographically it is Original in the dark. Decision D1 keeps the faces and leaves one lever as an option. If you want a voice for it, the plan is to use the three levers strategy §3.7 already defines (display weight, display tracking, kicker style) and no new font, so it costs no download.

### 3.3 Where design and accessibility pull apart

| Text | canvas `#080716` / surface-1 `#100E24` / surface-2 `#171432` |
| :--- | :--- |
| foreground `#F2F0FF` | 17.75 / 16.83 / 15.80 |
| muted-foreground `#9B97C0` | 7.20 / 6.83 / 6.41 |
| primary `#a78bfa` (kicker, links) | 7.33 / 6.95 / 6.53 |
| accent-text `#c4b5fd` / accent-text-2 `#f472b6` | 10.81 / 10.24 / 9.62 and 7.53 / 7.14 / 6.71 |
| text-subtle `#6A668F` | **3.72 / 3.52 / 3.31** |

| # | Tension | Decision | Mitigation |
| :--- | :--- | :--- | :--- |
| N1 | The primary button is the aurora gradient (violet-700 → pink-500 → blue-600) with a white label. The label sits over the pink-500 middle: **3.53:1**. The ends pass (violet-700 is 7.10:1, blue-600 is 5.17:1). | Keep the aurora gradient; it is Nebula's signature control. | Use pink-600 as the middle stop (4.60:1; the tokens file already uses it for the cosmic surface for this reason), or move the pink stop off-centre so the label sits on violet. |
| N2 | `--text-subtle` is 3.31–3.72:1, marked "decorative only" in the tokens. | Keep. | Same rule as O2. |
| N3 | A starfield sits behind the page (`nebula.css`). | Keep. | Already handled: stars are thinned to 35% behind the content column and the whole atmosphere is removed under `prefers-contrast: more` (`engine.css`). No change. |
| N4 | Link colour against body text is 2.42:1. | Keep. | Underline rule, §7.3. |

### 3.4 Multilingual

Identical to Original (§2.4).

### 3.5 Loading

Identical to Original (§2.5): nothing extra to load, so entering Nebula never waits on a font.

☐ Section 3 approved

---

## 4. Multiverse

### 4.1 Character and faces

A printed comic: loud hand-lettered caps for titles, a round friendly sans for reading, typewriter captions in yellow boxes. From the header and token block of `src/design-system/worlds/multiverse.css`.

| Role | Face | Arabic (`[data-world='multiverse']:lang(ar)`) |
| :--- | :--- | :--- |
| Display, h1, h2 | **Bangers** (one weight, capitals only) | **Lalezar** (one weight) |
| h3 – h6 (`--font-subheading`) | Rubik 700 | Rubik 700 |
| Text / UI / reading | Rubik | Rubik (it has Arabic) |
| Kicker | Space Mono 700 | Rubik 700, no caps, no tracking |
| Mono | Space Mono | Space Mono, left to right |

### 4.2 Scale: departures from the base

| Role | Base | Multiverse | Note |
| :--- | :--- | :--- | :--- |
| display | 40 → 72, 1.04, −0.035em, 700 | **48 → 92**, **1.0**, **+0.03em**, **400** | reaches 92 px at about 1500 px wide |
| h1 | 32 → 48, 1.1, −0.03em, 700 | **38.4 → 60**, 1.06, +0.035em, 400 | |
| h2 | 24 → 32, 1.18, −0.02em, 600 | **30.4 → 41.6**, 1.1, +0.045em, 400 | |
| h3 | 600, −0.015em | 700, −0.01em, in Rubik | size and line unchanged |
| h4 | 600 | 700, in Rubik | |
| lead | 400 | 500 | a little more ink on the halftone page |
| kicker | mono 500, +0.12em | Space Mono 700, +0.06em | set in a yellow caption box, rotated −1.2° |
| primary buttons | text face, 14 px | Bangers at 1.12em of the surrounding text, +0.06em | measured: 17.9px in body text, 15.7px in 14px interface text, the same at every button size (§11, F5) |

Sizes are larger than base because Bangers is condensed (average letter 0.367em against 0.468em for Plus Jakarta Sans), so it needs more size to carry the same weight on the page. Tracking is positive for the same reason; the stylesheet also re-asserts it on bare `h1`/`h2` so `tracking-tight` utilities do not jam the letters. Everything from body down is the base scale in Rubik.

### 4.3 Where design and accessibility pull apart

| Text | Dark: canvas `#0b0a12` / surface-1 / surface-2 | Light: canvas `#fff4dc` / surface-1 / surface-2 / section-alt-2 |
| :--- | :--- | :--- |
| foreground | 18.60 / 17.26 / 15.73 | 17.30 / 18.89 / 16.54 / 15.53 |
| muted-foreground | 11.11 / 10.31 / 9.39 | 8.58 / 9.38 / 8.20 / 7.71 |
| primary (links) | 6.81 / 6.32 / 5.76 | 5.28 / 5.76 / 5.04 / 4.74 |
| text-subtle | 5.83 / 5.41 / 4.93 | 5.28 / 5.77 / 5.05 / 4.74 |
| kicker ink on caption yellow | 13.72 | 13.08 |
| button label on yellow | 13.72 | 13.08 |

Every text pair passes, including the faintest tier. Multiverse's issues are about letterforms, not colour.

| # | Tension | Decision | Mitigation |
| :--- | :--- | :--- | :--- |
| M1 | Bangers is all capitals with one weight. Long passages in capitals are slower to read, and it has no lowercase to fall back on. | **Keep Bangers.** It is the world. | Hold it to lettering: display, h1, h2 only, never under 30 px as a heading. This is already how the stylesheet works (h3–h6 go to Rubik 700). Make it a written rule, and keep headings in this world short (a display line of about 40 characters). Because the capitals are in the font and not from `text-transform`, screen readers and copy-paste get normal sentence case; keep it that way. |
| M2 | Primary buttons use Bangers at 1.12em of the text around them: 15.7px in 14px interface text, 17.9px in body text (Phase 0). Strategy §3.2 says a display face is not used under 18 px. | Keep Bangers on primary buttons; the inked "POW" button is a signature. | Bangers capitals at 15.7 px are 11.3 px tall, taller than Inter capitals at 14 px (10.2 px), so size is adequate. Raise the label to a 16 px minimum, keep +0.06em, and keep every other control (secondary buttons, inputs, tabs, menus) in Rubik. Decided in D4: Bangers stays. |
| M3 | Bangers has only 400. A heading that also carries a weight utility gets a smeared fake bold from the browser. 32 `h1`/`h2`/`<Heading>` elements in `.tsx` files carry a weight class today (14 of them in `src/components/portfolio`). | Keep one weight. | Add `font-synthesis: none` to lettering-sized headings in this world, so a stray `font-bold` does nothing instead of smearing. Arabic already has this globally. |
| M4 | Lettering has a hard 3 px print shadow. Offset shadows reduce legibility at small sizes. | Keep the print shadow. | Already mitigated in the stylesheet: only h1/h2/display, a 1.5 px page-coloured gap between letter and shadow, none on kickers or small headings, all removed under `prefers-contrast: more`. One addition: express the offset in em (about 0.06em) so it stays in proportion at the 30 px end of h2. |
| M5 | Display line height is 1.0. Capitals with marks (Ä Ö Å Ü Ñ) rise above the cap height. | Keep 1.0 for English. | Measured (V1): Bangers's accented capitals rise 1.125em, so they reach 11.2px into the line above at display (90px), 4.4px at h1 and 2.2px at h2. Use about 1.15 for display, h1 and h2 in the languages with accented capitals. |
| M6 | Space Mono exists in 400 and 700 only. `type-ui-data` asks for 500 and gets 400; 600 gets 700. | Keep Space Mono for captions and data. | Set the mono weights explicitly for this world (ui-data 400, kicker and keyboard hints 700) so the result is designed rather than a fallback. Add Space Mono 400 to the registry's `fonts` so code and data do not swap in late. |
| M7 | In light, prose links are underlined in caption yellow (`text-decoration-color: var(--mv-caption-bg)`): **1.32:1** against the cream page, 1.44:1 on a white panel. The underline is effectively invisible, and it is the non-colour cue. (In dark the same yellow is 14.30:1.) | Keep the marker-pen idea. | In light, make it a real highlighter: a yellow band behind the lower part of the word plus an ink underline (17.30:1). Dark stays as it is. |
| M8 | Halftone dots, bursts and speed lines behind the page. | Keep. | Already handled: the atmosphere is masked to 20% behind the content column, panels are flat, the footer halftone sits above the text (`multiverse.css` §8–9). No change. |

### 4.4 Multilingual

- **Coverage:** Bangers, Rubik and Space Mono have Latin and Latin-extended. Rubik also has Arabic. Bangers and Space Mono do not, so in Arabic the stylesheet swaps display to Lalezar and the kicker to Rubik.
- **Checked (V2):** Bangers draws every letter the seven languages need, including ß, Å, Ø, Æ, Ñ, ¿, ¡, š and ž. The only character no face on the site draws is the arrow → (§11, F9).
- **Arabic pairing:** Lalezar (display, h1, h2) is a heavy poster face and a good match for Bangers in spirit. It has one weight, so the same single-weight rule as M3 applies; Arabic already has `font-synthesis: none`. Line heights are opened to 1.3 / 1.35 / 1.4 and tracking is zeroed in the `:lang(ar)` block. Lalezar's own vertical metrics are large (ascent plus descent about 1.57em). Measured (V3) at line height 1.3: the tallest marks clear the line above by 0.49em; a deep descender directly above a tall mark overlaps by 5px at 90px, 8px with the print shadow, which is rare enough to leave. Rubik carries Arabic body and kickers at the Arabic base sizes (body 17 px, line 1.75).
- **Latin inside Arabic headings** is drawn by Lalezar's own Latin letters (decision D6).
- **Long compounds:** Bangers is narrow, which helps, but display is also larger. Estimated capacity of one line at 375 px: about 18 characters at display, 22 at h1, 27 at h2 (see §7.5).

### 4.5 Loading

- **On demand:** Bangers (one file), Rubik (variable, so 400 and 700 are one file per subset), Space Mono 700, and in Arabic Lalezar and Rubik's Arabic subset.
- **Fallback shift is large here.** The heading stack is `'Bangers', 'Rubik', system-ui`. While Bangers loads, the title is drawn in a face about 30% wider (0.367em against roughly 0.47em), so headings re-wrap when it arrives. `next/font` generates a metric-matched `'Bangers Fallback'` (size-adjust 82.32%), but the world stack does not name it. The same is true of `'Rubik Fallback'` (104.98%) and `'Space Mono Fallback'` (137.28%).
- Body falls back to Inter, which is already loaded and within 2% of Rubik's width, so body text barely moves.
- **In Arabic, Bangers and Space Mono 700 are still downloaded** before the world opens (they have no `lang` in the registry), although the Arabic stacks do not use Bangers at all.

☐ Section 4 approved

---

## 5. Hextech

### 5.1 Character and faces

Engraved brass and arcane engineering: chamfered, technical capitals for titles and controls, a narrow technical sans for reading. From the header and token block of `src/design-system/worlds/hextech.css`.

| Role | Face | Arabic (`[data-world='hextech']:lang(ar)`) |
| :--- | :--- | :--- |
| Display / headings | **Oxanium** | **Reem Kufi** |
| Text / UI / reading | **Titillium Web** | IBM Plex Sans Arabic |
| Kicker, buttons, tabs, badges, keyboard hints | Oxanium 600 | Reem Kufi for the kicker |
| Mono | JetBrains Mono (not overridden) | JetBrains Mono, left to right |

### 5.2 Scale: departures from the base

| Role | Base | Hextech | Note |
| :--- | :--- | :--- | :--- |
| display | 40 → 72, −0.035em | 40 → **73.6**, **−0.012em**, 700 | Oxanium is wide and square; it needs almost no tightening |
| h1 | −0.03em | **−0.008em**, 700 | size unchanged |
| h2 / h3 / h4 | −0.02 / −0.015 / −0.01em | **0 / +0.005 / +0.01em**, 600 | |
| lead | 18 → 20, 1.5 | **19.2 → 21.6**, 1.55 | |
| reading | 17 → 19, 1.7 | **18 → 20**, 1.75 | |
| body | 16, 1.6 | **17**, 1.65 | |
| kicker | +0.12em, 500 | **+0.22em**, 600, Oxanium | between engraved rules |
| buttons | text face, 14 px | Oxanium 600, uppercase, +0.1em, 0.8em of the surrounding text | measured: 13.6px in 17px body text, 11.2px in 14px interface text, the same at every button size (§11, F5) |
| tabs / badges | text face | Oxanium, +0.1em / +0.08em | not uppercase |

The larger body, lead and reading sizes are an accessibility mitigation that is already in place: Titillium Web is narrow (average letter 0.421em against Inter's 0.478em) with a lower x-height (0.500 against 0.546), so it reads about 8% smaller than Inter at the same pixel size. The world compensates at 16 px and up, but **not** below: body-sm (14), caption (13), micro (12) and the whole interface scale are unchanged.

### 5.3 Where design and accessibility pull apart

| Text | Dark: canvas `#070b14` / surface-1 / surface-2 | Light: canvas `#f3ecdd` / surface-1 / surface-2 / section-alt-2 |
| :--- | :--- | :--- |
| foreground | 16.15 / 14.83 / 13.32 | 13.71 / 15.09 / 12.20 / 11.55 |
| muted-foreground | 9.25 / 8.50 / 7.63 | 6.62 / 7.28 / 5.89 / 5.58 |
| primary (links) | 11.38 / 10.45 / 9.39 | 6.09 / 6.70 / 5.42 / 5.13 |
| **kicker** (`--hx-gold`) | 11.38 / 10.45 / 9.39 | **3.29 / 3.61 / 2.92 / 2.77** |
| accent-text | 12.15 / 11.16 / 10.02 | 4.89 / 5.38 / **4.35 / 4.12** |
| text-subtle | 5.24 / 4.82 / **4.33** | **3.39 / 3.73 / 3.02 / 2.86** |
| primary button label on its plate | 9.31 – 13.16 | 4.95 – 9.28 |
| secondary button label | 9.48 | 7.07 |

Hextech has the most real conflicts of the five worlds.

| # | Tension | Decision | Mitigation |
| :--- | :--- | :--- | :--- |
| H1 | In light, the kicker is brass `#a8792a` at 12 px: **3.29:1** on the page and under 3 on deeper surfaces. It fails. | Keep the brass kicker between its engraved rule. | Set the kicker **text** in the dark brass the world already owns, `--hx-secondary-label` `#6b4a14` (6.83:1 on the page, 7.51 on surface-1, 6.08 on surface-2, 5.75 on section-alt-2), and keep the decorative rule beside it in bright gold. The rule currently takes `currentColor`, so give it `--hx-gold` explicitly. Dark is fine as it is (11.38:1). |
| H2 | The kicker is uppercase with +0.22em tracking. Very wide tracking turns a long string into separate letters. | Keep 0.22em; it is what makes it read as engraving. | Hold kickers to one line and about 24 characters (the one-line rule is already in strategy §3.5). Finnish and German kicker copy gets checked for length. Under `prefers-contrast: more`, cap tracking at the base 0.12em. |
| H3 | Buttons are Oxanium uppercase at `0.8em` of the text around them (Phase 0 corrected the plan here): 13.6px in 17px body text, but 11.2px in 14px interface text and 12px in Arabic interface text, under both floors. Every button size renders the same. | Keep the uppercase engraved capsule. | Size the label from the button's own size token instead of the text around it (§11, F5): 12.25px on small and medium, 14px on large, tracking trimmed from 0.1em to 0.08em, and never under the floor. Decision D2. |
| H4 | Titillium Web has no 500. `type-micro` and `type-ui-label` ask for 500 and silently get 400, so labels lose their emphasis in this world. 800 falls to 700. | Keep Titillium Web. | Give this world a weight map: micro and ui-label at 600. Titillium's 600 is a moderate semibold and reads well at 12–13 px. |
| H5 | Small text in Titillium reads about 8% smaller than in Inter (x-height 6.0 px at 12 px, against 6.55 px). To match Inter's 12 px it would need 13.1 px. | Keep Titillium for all text. | Step the small roles up one pixel in this world, the same move the Arabic tokens already make: body-sm 15, caption 14, micro 13, ui-body 15, ui-label 14, ui-meta 13. Costs a little density in dense UI. Decision D3. |
| H6 | In light, `--accent-text` `#8a5d0e` is 4.35:1 on surface-2 and 4.12:1 on section-alt-2. | Keep brass as the accent. | Darken the accent until it passes on the deepest surface it is used on, or restrict accent text to the page and surface-1 (4.89 and 5.38). |
| H7 | `--text-subtle` fails in light (2.86–3.73) and dips to 4.33 on dark surface-2. | Keep as a decorative tier. | Same rule as O2. |
| H8 | The primary button has an arc-blue core glowing along its lower edge, under the label. At full strength the glow would bring the label to about 3:1. The glow is centred below the button, so the label mostly sits above it. | Keep the charged core. | Checked (V4) from the gradients in `hextech.css`: at rest the glow does not reach the label; on hover the lowest contrast under the label is about 4.6:1 in light (at the label's bottom edge) and 7.3:1 in dark. Passes; no change. |
| H9 | Dark h1 has a soft gold glow (`text-shadow: 0 0 36px`). | Keep. | It is a wide, faint halo and does not blur the letter edges. Remove it under `prefers-contrast: more`, which is not done today. |

### 5.4 Multilingual

- **Coverage:** Oxanium and Titillium Web have Latin and Latin-extended, no Arabic. Reem Kufi has Arabic and Latin.
- **Arabic pairing:** Reem Kufi, a geometric Kufic face, is the right partner for Oxanium's squared forms. Display and h1 use 700, which Reem Kufi has. Line heights open to 1.35 / 1.4. Body is IBM Plex Sans Arabic at the Arabic base sizes.
- **Tension, Arabic kicker:** the kicker also becomes Reem Kufi, at the Arabic kicker size of 13 px. A geometric Kufic face at 13 px is at the edge of comfortable reading. Decision: keep Reem Kufi for the kicker because it carries the world; set it at 14 px. Decided in D9.
- **Buttons in Arabic** get `--font-kicker` too (Reem Kufi) at 0.8 × 15 px = 12 px. The `uppercase` and `letter-spacing` in the button rule are hard-coded rather than read from tokens; in Arabic the global rule in `typography.css` zeroes the tracking and uppercase has no effect, so the result is correct, but the 13 px Arabic floor is missed by one pixel. H3's fix covers it.
- **Latin inside Arabic headings** is drawn by Reem Kufi's Latin, not Oxanium (decision D6).
- **Long compounds:** Oxanium is wide. Estimated capacity at 375 px: about 19 characters at display, 24 at h1 (§7.5).

### 5.5 Loading

- **On demand:** Oxanium (variable, one file), Titillium Web 400 and 600 (two files; 700 is declared in `layout.tsx` but not in the registry, so a `font-bold` loads it late), and Reem Kufi in Arabic.
- **Fallback shift:** body is `'Titillium Web', 'Inter', system-ui`. Inter is 13.5% wider than Titillium, so body paragraphs re-wrap when Titillium arrives. `next/font` generates `'Titillium Web Fallback'` (94.44%) and `'Oxanium Fallback'` (103.86%); neither is named in the stacks.
- **In Arabic, Oxanium and both Titillium files are still downloaded** before the world opens, although the Arabic stacks reference neither.

☐ Section 5 approved

---

## 6. Trisolaris

### 6.1 Character and faces

A measuring instrument: tight, precise grotesque titles, neutral text, mono annotations with a signal dot. From the header and token block of `src/design-system/worlds/trisolaris.css`.

| Role | Face | Arabic (`[data-world='trisolaris']:lang(ar)`) |
| :--- | :--- | :--- |
| Display / headings | **Space Grotesk** 600 | IBM Plex Sans Arabic 600 |
| Text / UI / reading | Inter | IBM Plex Sans Arabic |
| Kicker, badges, tabs | **IBM Plex Mono** 500 | Plex Arabic for the kicker |
| Mono | IBM Plex Mono | IBM Plex Mono, left to right |

### 6.2 Scale: departures from the base

| Role | Base | Trisolaris | Note |
| :--- | :--- | :--- | :--- |
| display | 40 → 72, 1.04, −0.035em, 700 | **41.6 → 80**, **1.02**, **−0.055em**, **600** | the tightest setting on the site |
| h1 | 1.1, −0.03em, 700 | **1.06**, **−0.045em**, 600 | size unchanged |
| h2 / h3 | −0.02 / −0.015em | **−0.035 / −0.02em** | |
| h4 | −0.01em | −0.01em | same as base |
| reading | line 1.7 | line **1.8** | |
| kicker | JetBrains Mono, +0.12em | IBM Plex Mono 500, **+0.18em** | with a pulsing signal dot before it |
| buttons | text face | Inter 600, +0.06em, sentence case | |
| badges / tabs | text face | IBM Plex Mono, +0.08em / +0.1em | |

Body, small text and the interface scale are the base scale in Inter, so everything a reader spends time in is already the most legible setting the site has. Trisolaris concentrates its character in titles and labels, which is exactly the pattern this plan recommends.

### 6.3 Where design and accessibility pull apart

| Text | Dark: canvas `#050b18` / surface-1 / surface-2 | Light: canvas `#f5f8fc` / surface-1 / surface-2 / section-alt-2 |
| :--- | :--- | :--- |
| foreground | 17.90 / 16.31 / 14.75 | 15.64 / 16.65 / 14.37 / 14.00 |
| muted-foreground | 9.59 / 8.74 / 7.91 | 5.74 / 6.11 / 5.28 / 5.14 |
| primary (kicker, links) | 13.21 / 12.04 / 10.89 | 5.77 / 6.15 / 5.31 / 5.17 |
| accent-text-2 | 8.11 / 7.39 / 6.69 | 5.81 / 6.19 / 5.34 / 5.20 |
| text-subtle | 6.12 / 5.58 / 5.04 | **4.29** / 4.56 / **3.94 / 3.84** |
| button label | 12.53 | 6.15 |
| muted text on a glass card (dark, composited) | 8.87 | n/a |

| # | Tension | Decision | Mitigation |
| :--- | :--- | :--- | :--- |
| T1 | Display at −0.055em and h1 at −0.045em. Tight tracking is the "calculated" voice, but pairs such as rn, ri and fi can close up and read as other letters. | Keep it on display and h1, where letters are 32 px and larger. | The tokens already relax it step by step (h2 −0.035, h3 −0.02, h4 −0.01). Measured (V5) at the phone sizes: rn, rm and ri keep 1.25px of white space at h2 and 1.75px at display; cl 1.5px. Only vv touches (0px at h2, −0.25px at display), as it does in Original. No change; vv is rare in the site's languages. Never apply these values under 20 px. |
| T2 | Display line height 1.02 with multi-line headings and Nordic capitals. | Keep for English. | Measured (V1): Space Grotesk's accents clear the line above by 5.4px at display, 4.9px at h1 and 6.8px at h2. No change needed in any language. |
| T3 | Kicker in mono capitals at +0.18em. | Keep. | One line, about 28 characters. Contrast is fine in both appearances (13.21 and 5.77; 5.17 on the deepest light surface). The pulsing dot already stops under reduced motion (`trisolaris.css`). |
| T4 | Secondary buttons use `--muted-foreground` for the label. | Keep the quiet secondary. | Passes: 9.59 dark, 5.74 light. No change. |
| T5 | Text sits on blurred glass with a live three-body simulation moving behind it. | Keep the glass. | Contrast on the composited card is fine (8.87 for muted text). The atmosphere is already removed under `prefers-contrast: more`. Add: under the same query, make cards a solid `--surface-1`. |
| T6 | `--text-subtle` in light is 3.84–4.56. | Keep as decorative. | Same rule as O2. |
| T7 | IBM Plex Mono is loaded at 400 and 500 only. A heavier request (a bold keyboard hint, a `font-bold` on data) gets a fake bold. | Keep the two weights; the instrument voice is light. | `font-synthesis: none` on the mono role in this world, and no mono heavier than 500. |

### 6.4 Multilingual

- **Coverage:** Space Grotesk and IBM Plex Mono have Latin and Latin-extended, no Arabic. The registry lists no Arabic face for this world because the Arabic stacks use the base Arabic face.
- **Arabic pairing:** every role becomes IBM Plex Sans Arabic. Display is 600 here (the Latin token is 600, and the Arabic block does not change weight), one step lighter than Original's 700, which suits the world. Line heights open to 1.3 / 1.35. Plex Arabic beside Plex Mono is a family pairing, so mixed Arabic and code look related.
- **What is lost in Arabic:** the mono kicker. The signal dot stays and carries the identity. That is an acceptable, deliberate trade; no change proposed.
- **Long compounds:** Space Grotesk is the widest display face (0.489em), offset by the tight tracking. Estimated capacity at 375 px: about 19 characters at display, 24 at h1 (§7.5).

### 6.5 Loading

- **On demand:** Space Grotesk (variable, one file) and IBM Plex Mono 500 (400 is declared in `layout.tsx` but not in the registry, so code blocks load it late). Body is Inter, already on the page, so entering Trisolaris moves no body text at all.
- **Fallback shift:** headings are `'Space Grotesk', 'Inter', 'Inter Fallback', …`. Inter is 2% narrower than Space Grotesk, a small shift. This is the only world stack that names a metric-matched fallback. `'Space Grotesk Fallback'` (109.69%) and `'IBM Plex Mono Fallback'` (134.59%) are generated and unused.
- Lightest world to enter: two font files.

☐ Section 6 approved

---

## 7. Rules that hold in every world

These are the shared floor. A world may go further; it may not go under.

### 7.1 Sizes

- **12 px is the floor for Latin, 13 px for Arabic**, including text sized in `em` inside a component. Any world rule that scales type must carry a floor (`max(0.75rem, …)`). Known breaches today: Hextech buttons in 14px interface text (11.2px) and in Arabic interface text (12px, under the 13px Arabic floor) (`hextech.css`, §11 F5), and the Explorer preview's `.wp-kicker` at 0.6875rem = 11 px (`src/design-system/worlds/explorer.css`).
- **Running text is always in a text face:** Inter, Rubik, Titillium Web or IBM Plex Sans Arabic. A display face never sets more than two lines.
- **Display faces have their own floors:** Bangers 30 px as a heading and 16 px on a button; Oxanium 12 px (capitals only below 16 px); Space Grotesk 18 px; Lalezar 24 px; Reem Kufi 14 px.
- **Body is at least 16 px** in every world (17 px in Hextech and in Arabic).

### 7.2 Contrast

- Foreground on any surface: 7:1 or better. Every world clears this today (lowest is 11.55, Hextech light).
- Muted text, kickers, links and button labels: 4.5:1 on **every** surface they can appear on, not only the page background. Failing today: Hextech light kicker and accent (H1, H6), Original primary button labels (O1), Nebula primary button middle (N1).
- `--text-subtle` is decorative in every world and never carries information.
- `src/docs/WORLD_ENGINE.md` states "All world token pairs meet WCAG AA". After Phase 2 that becomes true; today it is not, so the sentence should be corrected when the fixes land.

### 7.3 Links and focus

- **Links inside running text are underlined in every world.** Link colour against body text is under 3:1 in most world and appearance pairs (1.35 to 2.84; only Multiverse light reaches 3.28), so colour alone is never the cue. The underline itself must reach 3:1 against the background (Multiverse light is 1.32 today, M7).
- **Focus ring:** at least 2 px, offset at least 2 px, 3:1 against the surface. Multiverse (14.30 / 17.30), Hextech (13.16 / 6.09) and Trisolaris (13.21 / 5.77) already define one. Original and Nebula get a base ring (O5).
- A world may restyle the ring (thicker, glowing, offset) but may not remove it.

### 7.4 Weight, case and tracking

- **Never ask a face for a weight it lacks.** Each world gets an explicit weight map in its token block (H4, M6, T7), and single-weight display faces get `font-synthesis: none` so nothing is faked.
- **Uppercase** stays reserved for the kicker (strategy §3.5), plus Hextech buttons as the one approved world exception. Tracked capitals are one line and about 24–28 characters at most.
- **Arabic:** no tracking, no uppercase, no italic, no weight above what the face has. Already enforced globally in `typography.css`; world stylesheets must read case and tracking from the tokens so that rule keeps working.
- **Italics:** no face has a real italic loaded, so every italic on the site is synthesised (decision D7).

### 7.5 Long words and hyphenation

Estimated characters that fit on one line at a 375 px window (343 px text column), from average letter width and the world's tracking. Treat as ±10%.

| World | display | h1 | h2 |
| :--- | :--- | :--- | :--- |
| Original / Nebula | about 20 | about 24 | about 32 |
| Multiverse | about 18 | about 22 | about 27 |
| Hextech | about 19 | about 24 | about 31 |
| Trisolaris | about 19 | about 24 | about 31 |

Words the site will meet: *Saavutettavuusarviointi* (23), *käyttöliittymäsuunnittelu* (25), *Barrierefreiheitsprüfung* (24), *Benutzeroberflächengestaltung* (29), *tillgänglighetsgranskning* (25). So a single compound can be wider than the screen at display size in every world, and at h1 in most.

Measured in Phase 0 with the site's own longest words, at a 375px window:

| Language | Longest word | Fits at | Runs out of the column |
| :--- | :--- | :--- | :--- |
| fi | *Mobiilikäyttöliittymämallien* (28) | h2 (all but Multiverse) | display and h1 in every world; h2 in Multiverse |
| da | *Brugergrænsefladearkitektur* (27) | h2 (all but Multiverse) | display and h1 in every world; h2 in Multiverse (+30px) |
| sv | *gränssnittsspecifikationer* (26) | h2 | display and h1 in every world |
| de | *Markteinführungsstrategie* (25) | h2 (all but Multiverse) | display and h1 in every world; h2 in Multiverse (+1px) |
| es | *multidisciplinares* (18) | display | Multiverse display (+1px) |
| en, ar | *indistinguishable* (17); Arabic words are short | display | nowhere |

These words sit in body copy today, so the table is about capacity. One real heading already overflows: the Finnish Home hero title (§11, F1).

Today (`typography.css`): Finnish paragraphs and list items hyphenate automatically; Finnish h1–h3 are `hyphens: manual`; German, Swedish, Danish and Spanish have no rule at all; and there is no `overflow-wrap` safety net on headings.

Rules:

- Extend automatic hyphenation of running text from Finnish to German, Swedish and Danish (Spanish optional; its words are shorter).
- Headings never overflow: add `overflow-wrap: break-word` to headings as the last resort, in every world.
- Display and h1 in Finnish, German, Swedish and Danish need a better break than the last resort. Two ways to get it, decision D5: automatic hyphenation of large headings on narrow screens, or soft hyphens placed by hand in the translated strings.
- All locales except English are machine-translated (`src/i18n.ts`), so heading lengths in the other six have not been reviewed by a reader. The specimen should show real headings from the locale files, not only samples.

### 7.6 Motion

- Type does not move for decoration. Entrances that animate letter-spacing or blur (`veil-word-in` in `engine.css`, `hx-reveal` in `hextech.css`, `mv-pop` in `multiverse.css`) are one-shot and already collapse under reduced motion through the global rule in `src/app/globals.css` (all animation durations become 0.01 ms). Keep new type animation inside that rule.
- Looping motion beside text (the Trisolaris signal dot) stops under reduced motion and under the Explorer's ambient-motion switch.

### 7.7 Zoom, reflow and user settings

- All type tokens are in `rem`, and fluid sizes are `rem + vw` clamps, so browser zoom and the user's default font size both work (`tokens.css` §3).
- Fluid roles must keep their maximum under 2.5 times their minimum so 200% zoom really doubles the text. Largest ratio today is 1.92 (Multiverse and Trisolaris display). Any new world token must stay under 2.5.
- At 200% zoom and at 320 px wide, no heading may force horizontal scroll (§7.5) and no text container may have a fixed height.
- `text-size-adjust: 100%` is already set. Print offsets in px (Multiverse shadows) should move to em so they scale with the text.
- User text-spacing overrides must not clip: no fixed heights on buttons' text boxes, tabs or badges in any world.

### 7.8 `prefers-contrast: more` and forced colours

Already done: the atmosphere is removed in every world (`engine.css`), and Multiverse drops its lettering shadows, footer halftone and panel halftone. To add so the behaviour is the same everywhere:

- `--text-subtle` resolves to `--muted-foreground`;
- Hextech drops the h1 glow and caps kicker tracking at 0.12em;
- Trisolaris cards become solid.

### 7.9 Numerals and data

Tabular, lining numerals on anything that updates or lines up, in every world (the `type-metric`, `type-ui-data`, `type-ui-metric` and `nums-tabular` utilities already do this). Arabic keeps Western digits (`ar-u-nu-latn` in `src/i18n.ts`).

☐ Section 7 approved

---

## 8. Loading and performance, across worlds

| Topic | Today | Plan |
| :--- | :--- | :--- |
| Preloaded faces | Plus Jakarta Sans and Inter, Latin (`layout.tsx`) | No change. No world face is ever preloaded for a visitor who is not in that world. |
| World switch | Waits for the registry's `fonts`, 4 s timeout (`assets.ts`) | Keep. Complete the lists so nothing a world needs at first view arrives late: Space Mono 400 (Multiverse), Titillium Web 700 if it stays in use (Hextech), IBM Plex Mono 400 (Trisolaris). |
| Fonts a locale does not use | Latin-only faces load in Arabic too (Bangers, Space Mono, Oxanium, Titillium Web) | Let a registry entry exclude a language, so Arabic downloads only what its stacks reference. |
| Fallback metrics | Base stacks name their metric-matched fallbacks. World stacks do not (only Trisolaris names `'Inter Fallback'`), so text re-wraps when a world face arrives: worst for Bangers (its fallback is about 30% wider) and Titillium Web (Inter, its fallback, is 13.5% wider). | Put each face's generated fallback directly after it in the world stacks: Bangers 82.32%, Rubik 104.98%, Space Mono 137.28%, Lalezar 93.32%, Oxanium 103.86%, Titillium Web 94.44%, Reem Kufi 96.90%, Space Grotesk 109.69%, IBM Plex Mono 134.59%. Checked (V7): a fresh build emits all nine under those names. Note they are tuned on Latin widths, so Arabic fallback stays approximate. |
| Returning visitor in a stored world | `bootstrap.ts` sets the world before paint; its fonts are not preloaded, so the first paint uses fallbacks and then swaps | With metric fallbacks in place the swap stops moving layout. Going further (injecting preload links for the stored world from a build-time list) is decision D11. |
| Sizes | Measured in a fresh export (V9). What `prepareWorld` downloads before a world opens: Multiverse 60.6 KB in 3 files (121.7 KB, 5 files, in Arabic); Hextech 36.0 KB in 3 (48.0 KB, 4, in Arabic); Trisolaris 31.6 KB in 2 either way. In Arabic, Multiverse still fetches Bangers and Space Mono 700 (26 KB) and Hextech Oxanium and Titillium Web (36 KB), none of which its Arabic stacks use. | Keep the budget below; let a registry entry exclude a language (Phase 4). |

Budget proposal: entering a world costs at most three font files in a Latin locale, and in Arabic only the files its Arabic stacks use. Today (V9): Multiverse 3 files, 60.6 KB (5 files, 121.7 KB, in Arabic); Hextech 3, 36.0 KB (4, 48.0 KB); Trisolaris 2, 31.6 KB. Every page also preloads Roboto Flex today, 85 KB that only the Android prototypes use (§11, F6).

☐ Section 8 approved

---

## 9. Open decisions

Decided on 11 Dec 2026: all eleven recommendations were accepted as written. The table is now the record of what was agreed. Phase 0 raised two more, D12 and D13, in §11.2.

| # | Decision | Decided (as recommended) |
| :--- | :--- | :--- |
| **D1** | Should Nebula have its own typographic voice, or stay identical to Original? | Keep the faces. Optionally give it one lever from strategy §3.7 (for example display at 600 with slightly tighter tracking). No new font. |
| **D2** | Hextech buttons are 11.2 px uppercase. Raise them? | Yes: 12.25 px with tracking trimmed to 0.08em. The engraved look survives; the floor is respected. |
| **D3** | Step Hextech's small sizes up one pixel to offset Titillium Web's small x-height? | Yes. Same move the Arabic tokens already make. Costs some density in dense UI. |
| **D4** | Multiverse primary buttons in Bangers: keep at 16 px minimum, or move to Rubik 700 capitals? | Keep Bangers at 16 px minimum. It is the signature control. |
| **D5** | Long Finnish, German, Swedish and Danish words in large headings on phones: automatic hyphenation, or soft hyphens placed by hand in the copy? | Hand-placed soft hyphens for the few display and h1 strings, automatic for h2 and below, `overflow-wrap` as the net under both. A hyphenated title should be a chosen break. |
| **D6** | Latin words and digits inside Arabic text: drawn by the Arabic face's own Latin (today), or by the world's Latin face? | Keep today's behaviour and document it. Putting the Latin face first would also take over spaces, digits and punctuation in Arabic lines, which risks uneven spacing. |
| **D7** | Italics are synthesised everywhere. Load real italics for Inter, Rubik and Titillium Web, or stop using italic? | Load real italics for the three text faces as separate non-preloaded declarations, so they download only on pages that use italic. There are 9 uses today. |
| **D8** | Original's primary button fills move one step darker so the white label passes (indigo-600, emerald-700). This is a visible colour change. | Yes. The alternative is a dark label in dark mode, which changes the look more. |
| **D9** | Hextech's Arabic kicker: Reem Kufi at 14 px, or IBM Plex Sans Arabic 600? | Reem Kufi at 14 px. Keeps the world's voice in the smallest label. |
| **D10** | A designed base focus ring for Original and Nebula? | Yes: 2 px in the primary colour, 2 px offset. |
| **D11** | Preload the stored world's fonts for returning visitors, using a build-time list in the bootstrap script? | Not yet. Do the metric fallbacks first (Phase 4) and measure. Add the preload only if a visible swap remains. |

☑ Section 9 decided (11 Dec 2026, all recommendations accepted)

---

## 10. Implementation order

Six phases. Each can be reviewed and committed on its own. Phases 1 to 4 each change what a visitor sees, so each should be checked against snapshots from Phase 0.

### Phase 0 — Measure and show (no visual change to the site)

Make the conflicts in this plan visible before changing anything.

- Extend the specimen to show all five worlds side by side in both appearances. The engine already supports scoping a world to one element (`.world-scope[data-world]`, `engine.css`).
- Add the four missing locales; read the families from the world's computed styles instead of a hard-coded list; print characters per line and the face actually rendered; fix the copy typo.
- Add a "stress" block per world: longest real heading from each locale file, wrapped display headings with Ä Ö Å Ü, the tight pairs (rn, ri, fi), two-line Arabic display, the kicker at its longest string, buttons at every size.
- Settle every **to verify** item in this plan and record the result here.
- Add world and locale to the snapshot matrix; measure world font file sizes from a fresh build.

Files: `src/app/design/typography/page.tsx`, `scripts/visual-snapshots.js`, this document.

**Built 11 Dec 2026, waiting for review.** The specimen became fifteen files in `src/app/design/typography/`, none over 400 lines: `page.tsx` picks the stress strings from the site's copy at build time (`copy.ts`); `Specimen.tsx` holds the view, world, appearance and language, all kept in the URL; `Detail.tsx` shows one world in depth; `Compare.tsx` and `compare-measure.ts` show all nine world and appearance pairs with a table of checks; `Stress.tsx` and `StressControls.tsx` hold the stress tests; `measure-colour.ts`, `measure-faces.ts` and `measure-text.ts` (behind `measure.ts`) do the measuring: contrast against the surfaces under the text, faces and weights from `document.fonts`, letter coverage, ink extents and gaps on a canvas, characters per line; `samples.ts`, `prose-samples.ts` and `shared.tsx` hold copy and shared parts. `scripts/visual-snapshots.js` takes `--worlds` and `--locales` and sets the world the way a returning visitor's is set. Checked in a production export: lint and types pass, every world and language renders and measures. Not done: no snapshot baseline was saved for the full matrix; it is large (567 pages at two widths) and belongs to the change being checked. Only Chrome was used; Firefox and Safari draw canvas text slightly differently, so their figures can differ by a pixel or so.

### Phase 1 — Shared safety net (§7)

- Heading `overflow-wrap`; hyphenation for German, Swedish and Danish; `font-synthesis` rules; underline rule for links in running text; `prefers-contrast` additions.
- Base focus ring for Original and Nebula (D10).
- The 11 px preview kicker.
- Added by Phase 0: scope type tokens and component rules to their own world, so previews stop inheriting the page's world (F2, which also settles F4); the Arabic zero-tracking rule by direction rather than by ancestor (F3); a soft hyphen in the Finnish hero title, a live overflow (F1, by D5).

Files: `src/design-system/typography.css`, `src/app/globals.css` (focus ring only), `src/design-system/worlds/engine.css`, `src/design-system/worlds/explorer.css`; for F2, `src/design-system/tokens.css` and the selectors in the three world stylesheets; for F1, `src/locales/fi/home.ts` or `src/data/homeCopy.ts`, wherever the Finnish hero title lives.

### Phase 2 — Contrast and size fixes, per world (§2.3 – §6.3)

- **Hextech:** kicker colour in light (H1), button size (H3, D2), weight map (H4), small-size step (H5, D3), accent on deep surfaces (H6), glow under high contrast (H9).
- **Multiverse:** light link underline (M7), button minimum (M2, D4), mono weights (M6), shadow offset in em (M4).
- **Original and Nebula:** button fills (O1, D8; N1).
- **Trisolaris:** solid cards under high contrast (T5), mono synthesis (T7). Phase 0 showed no h2 tracking problem (T1), so that item is dropped.
- **Multiverse and Hextech buttons:** size labels from the button's own size token (F5). **Multiverse ui-title:** per D12 (F7).

Files: `src/design-system/worlds/hextech.css`, `multiverse.css`, `trisolaris.css`; `src/design-system/tokens.css` (`.theme-light`, `.theme-dark`, `.theme-colorful` button tokens only).

### Phase 3 — Multilingual and Arabic (§2.4 – §6.4, §7.5)

- Per-language line height for wrapped headings, which Phase 0 showed is needed: Original display about 1.1, Multiverse display, h1 and h2 about 1.15, in fi, sv, de, da and es (V1). Hextech, Trisolaris and Arabic need none.
- The Home eyebrow kicker on phones, per D13 (F8).
- Hextech Arabic kicker size (D9); Arabic floors in world button rules.
- Soft hyphens in the long display and h1 strings (D5).
- Real italics (D7).

Files: the three world stylesheets' `:lang(ar)` blocks, `src/design-system/typography.css`, `src/app/layout.tsx` (italic declarations), `src/locales/{fi,de,sv,da}/common.json` (soft hyphens only).

### Phase 4 — Loading (§8)

- Metric-matched fallbacks in every world stack.
- Complete the registry font lists; let an entry exclude a language.
- Record per-world font cost against the budget.
- Preload only the faces a page uses, so Roboto Flex stops loading on every page (F6).
- Arrows that carry meaning in case-study text: set them with the icon set; elsewhere the system arrow stays (F9, low priority).

Files: the three world stylesheets (font stacks), `src/worlds/registry.ts`, `src/worlds/types.ts`, `src/worlds/assets.ts`. Only if D11 is reopened after measuring: `src/worlds/bootstrap.ts` and `scripts/inject-font-preloads.js`.

### Phase 5 — Make it binding

- Correct the accessibility and type statements in `src/docs/WORLD_ENGINE.md`, and add "check the specimen in every locale" to its "Adding a world" steps.
- Add the per-world rules to `src/design-system/CONVENTIONS.md`: role not face, floors, weight maps, underline, one display face per world.
- Consider extending `eslint-rules/no-arbitrary-type.js` so world stylesheets cannot set a font size in `em` without a floor.
- Update `REDESIGN_STRATEGY.md` §9.0 when phases land.

Files: `src/docs/WORLD_ENGINE.md`, `src/design-system/CONVENTIONS.md`, `eslint-rules/no-arbitrary-type.js`, `REDESIGN_STRATEGY.md`.

☐ Section 10 approved

---

## 11. Phase 0 results

Phase 0 measured the plan against the running site. Beyond the ten checks in Appendix A it found nine problems; each is listed with how it was found, and the phase that fixes it. Two of them need your call (D12, D13).

### 11.1 Findings

| # | What Phase 0 found | Evidence | Fix, and where |
| :--- | :--- | :--- | :--- |
| **F1** | The Finnish Home hero title runs out of the phone column in every world: *tekoälyjärjestelmät* is wider than 343px at display size. | Specimen, all nine previews: +3px (Trisolaris) to +42px (Multiverse). Confirmed on `/fi/` at 375px in Original: 350px in a 343px column. | A soft hyphen in the string (D5). Moved into Phase 1 because it is live. |
| **F2** | A scoped preview (the World Explorer, the specimen) inherits the page's world. With the site in Multiverse, every other world's preview gets Multiverse's yellow kicker box and print shadow, and Original and Nebula previews even get Bangers headings, because those two worlds never redeclare the type tokens and a page world's component rules match from the root. | Specimen in Multiverse: computed styles of all nine previews. | Phase 1: reset the base type tokens on every world scope (`[data-world]` beside `:root` in `tokens.css`), and keep a world's component rules out of other worlds' scopes (a lower boundary on the world selectors, for example CSS `@scope`; check Firefox support before relying on it). |
| **F3** | Arabic text inside a left-to-right page keeps Latin tracking: the rule that sets Arabic letter-spacing to 0 excludes anything inside `[dir='ltr']`, and the page root of an English page is that. Arabic pages are not affected. | Specimen in Arabic: Hextech buttons keep 0.1em. | Phase 1: select by direction (`:dir(rtl)`) instead of by ancestor, in `typography.css`. |
| **F4** | In a scoped preview, a few Arabic line heights take the world's Latin values: Hextech body 1.65 (1.75 on the page), lead 1.55 (1.7), reading 1.75 (1.85); Trisolaris reading 1.8 (1.85). On the page root the Arabic values win; on a scope the two rules tie and the world wins by order. | Specimen in Arabic, Hextech and Trisolaris. | Settled by F2's fix if the Arabic base block is also declared for `[data-world]:lang(ar)`; otherwise state the values in each world's `:lang(ar)` block. |
| **F5** | Multiverse and Hextech size button labels in `em` of the text around the button, not of the button: Hextech 13.6px in body text but 11.2px in 14px interface text; Multiverse 17.9px or 15.7px. Small, medium and large buttons render the same size. | Specimen, buttons in two contexts. Corrects H3 and M2, which assumed 14px. | Phase 2: size labels from the button's own size token (`--btn-font-size-*`), keeping D2 (Hextech never under 12px, 13px in Arabic) and D4 (Multiverse at least 16px). |
| **F6** | Roboto Flex, the Android prototypes' face (85 KB, the largest font file), is preloaded on every page. `scripts/inject-font-preloads.js` adds every preloadable font to every page of a Windows build. | Fresh export: three preload links on `/`, `/en/`, `/fi/`, `/ar/`. | Phase 4: preload only the faces a page's own CSS uses. Until then the first visit to any page downloads 85 KB it does not need, if the site is deployed from a Windows build. |
| **F7** | Multiverse sets `type-ui-title` (20px panel titles) in Bangers at weight 600, which Bangers does not have, so the browser draws a fake bold; on an `h2` it also gets the lettering shadow. In Arabic it renders Lalezar at 400. | Specimen, weight check. | Phase 2, per D12. |
| **F8** | The Home eyebrow kicker wraps on phones in every language and world: two lines, three in Finnish. The plan holds kickers to one line. | Specimen, real copy at 375px; visible on `/fi/`. | Phase 3, per D13. |
| **F9** | No web face on the site draws the arrow →: Google's latin subset stops short of it. It always comes from a system font. It appears in case-study text and labels (Game Strategy, Healthcare Prioritization, Intelligence by Design, Prompt as UX). | Specimen, letter coverage of all thirteen faces. | Phase 4, low priority: where an arrow carries meaning in a case study, set it with the icon set; elsewhere the system arrow stays. |

Also measured, and in order: no world face lacks a letter its languages need; the measure holds at 65–66 characters per line in every text face (English sample); and the contrast table in the specimen reproduces the plan's numbers (the Hextech light kicker at 3.28:1 and accent at 4.34:1, Original's primary buttons at 4.46:1 and 3.76:1, Nebula's gradient at 3.52:1).

### 11.2 New decisions

| # | Decision | Recommendation |
| :--- | :--- | :--- |
| **D12** | Multiverse `type-ui-title` (F7): Bangers, or the text face? | Rubik 700, as Multiverse already does for h3 and h4. Bangers is lettering; at 20px in product panels it would need a fake bold or lose its shadow anyway. |
| **D13** | The Home eyebrow kicker on phones (F8): it breaks the one-line rule in every language. | Let this one kicker wrap to two balanced lines on phones: it is the page's identity line, not a section label. Shorten the Finnish string so it fits in two. The alternative is a shorter eyebrow on phones (the three disciplines without the name). |

☐ Section 11 approved, D12 and D13 decided

---

## Appendix A — Items verified in Phase 0

All ten settled on 11 Dec 2026, in the specimen against a production export unless the row says otherwise.

| # | What | Where it matters | Result |
| :--- | :--- | :--- | :--- |
| V1 | Wrapped display headings with Ä Ö Å Ü Ñ at line heights 1.0, 1.02 and 1.04 | O3, M5, T2 | Accents reach into the line above in Original display (1.1px) and in every Multiverse heading role (display 11.2px, h1 4.4px, h2 2.2px). Hextech and Trisolaris clear by 4.9px or more. A descender directly above an accent overlaps in every world at display size; that is true of any tight display setting and is left alone. |
| V2 | Bangers draws ß, Å, Ø, Æ, Ñ, ¿, ¡ | §4.4 | Yes, and every other letter the seven languages need. No web face on the site draws the arrow → (F9). |
| V3 | Two-line Arabic display in Lalezar (1.3), Reem Kufi (1.35) and Plex Arabic (1.2 and 1.3) | §4.4, §5.4, §6.4 | Marks clear the line above by 0.26em or more in all four. A deep descender directly above a tall mark overlaps by 11px in Plex Arabic at 1.2 (Original display, 72px), 5px in Lalezar (8px with its print shadow), 4px in Reem Kufi, 2.7px in Plex Arabic at 1.3. Watch Original's Arabic display; no change proposed yet. |
| V4 | Pixels behind the Hextech primary button label, at rest and on hover | H8 | Computed from the gradients: no glow under the label at rest; on hover about 4.6:1 at worst in light, 7.3:1 in dark. Passes. |
| V5 | Space Grotesk pairs rn, ri, fi at h2, 24 px, −0.035em | T1 | Measured on the ink, after kerning and tracking: rn, rm and ri 1.25px apart, cl 1.5px; only vv touches. Same picture in Original. Bangers's rm touches at display and h1, which reads as comic lettering. No change. |
| V6 | Characters per line of `measure-reading` in Rubik and Titillium Web (the 52ch value was tuned for Inter) | §1.3 | 66 in Rubik, 65 in Titillium Web, 66 in Inter: all inside 60–72. |
| V7 | The generated `'<Family> Fallback'` faces exist in a fresh build for all nine world faces | §8 | Yes, all nine, with the size-adjust values in §8. |
| V8 | Font preload links are present in a fresh export | §1.5 | Yes, on every page, but three of them: Roboto Flex for the Android prototypes is preloaded everywhere (F6). |
| V9 | File size of each world face | §8 | Per world, see §8. Largest single files: Inter latin 71 KB, Roboto Flex 85 KB; world faces 9–35 KB each. |
| V10 | The five uses of `--text-subtle` carry no information | O2 | It has no use on any page; the five hits were the `/design` reference, `tokens.ts` and Tailwind config. |

## Appendix B — Source files read for this plan

`src/worlds/registry.ts`, `types.ts`, `assets.ts`, `bootstrap.ts`, `transitions.ts`; `src/design-system/tokens.css`, `typography.css`, `controls.css`; `src/design-system/worlds/engine.css`, `explorer.css`, `original.css`, `nebula.css`, `multiverse.css`, `hextech.css`, `trisolaris.css`; `src/app/layout.tsx`, `globals.css`, `no-glow.css`; `src/app/design/typography/page.tsx`; `src/components/ui/Text.tsx`, `Heading.tsx`, `Button.tsx`; `src/i18n.ts`; `tailwind.config.js`; `scripts/inject-font-preloads.js`, `scripts/visual-snapshots.js`; `REDESIGN_STRATEGY.md` §3, §9, §10; `REDESIGN_MASTERPLAN.md` §4.1; `src/docs/WORLD_ENGINE.md`. Neither redesign document mentions worlds; `WORLD_ENGINE.md` is the only existing document that does.
