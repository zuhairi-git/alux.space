# ALUX.SPACE — Ecosystem Redesign Strategy

> **Companion to** [REDESIGN_MASTERPLAN.md](REDESIGN_MASTERPLAN.md). The masterplan says *what* each surface should become. This document adds what it leaves open: a measured audit of where the site stands after the first iteration, a full typography system, the rest of the design-system specification, an identity model for individual projects, adaptive rules per screen size, and a re-baselined roadmap with dependencies and exit criteria.
>
> **Status (7 Dec 2026):** Phases 0 and 2 done. Phase 1 built and awaiting review. Phase 3 built; its Lighthouse performance target is not met on mobile. Phase 4 in progress: the kit, the hub and the first flagship are done. Details in [§9.0 Progress](#90-progress).
>
> **Audited:** commit `8fe75da` ("First iteration"), 7 Dec 2026 — source code plus rendered pages at 1440 px and 375 px, Cosmic theme, `en` and `ar`.

---

## 1. Where the site stands

The first iteration touched every phase of the masterplan at once. The shell, home, hub and blog now look like one product on desktop. What it did not do is finish any layer: the foundations are still bypassed by most components, so the consistency is hand-painted rather than systemic.

### 1.1 Masterplan status

| Masterplan item | State now | What remains |
| :--- | :--- | :--- |
| Fonts swapped to Plus Jakarta Sans / Inter / JetBrains Mono / IBM Plex Sans Arabic | Loaded | Variables are still named `--font-poppins`, `--font-roboto`, `--font-tajawal`. The type scale is not applied (see §3). |
| Unified navigation, `Cmd+K`, mini-player | Shipped | Every page logs a hydration error from `Tooltip` (`Math.random()` id, `ui/Tooltip.tsx:18`). |
| Single homepage | Live page is `HomeModern` | `HomeClassic`, `HomeDesignSwitch` and four hero variants are still in the repo, unused (about 1,300 lines). |
| Non-locale routes consolidated | `/blog` stubs redirect | `/portfolio/collaboration` still renders the Workflow study a second time. |
| Blog: magazine index, TOC, 68ch measure | Shipped | Content still lives in one 1,105-line `data.ts`. No next/previous, no related posts, no Article structured data. |
| One audio engine | Not done | Three engines exist. Two independent players render on the same episode page. |
| Prompt Lab | Shipped with 5 blueprints | A case study advertises "30+ blueprints". |
| Portfolio in three tiers, all studies published | Shipped | 11 studies exist, not 12. Copy is inline. Six older studies have no Arabic. |
| Case Study Kit | Partly | Fake "100%" bars remain in Workflow, Market Intelligence and Accessibility. No chapter rail. `CaseStudySection` ignores its `accent` prop and prints "0N · SECTION" in English. |
| Device Studio | Shipped | App content mounts twice at every width. No safe-area insets. OS switch loses tab and theme. No theme control. |
| iOS vs Android differentiation | Bottom nav only | Headers, sheets and controls are the same component with different radii. |
| Workflow portal decomposed | 2,047 → 827 lines, token-pure | Back/Forward does not move between tabs. Copilot drawer is open by default and covers the screen on a phone. English only. |
| Healthcare simulator | Embedded | ±5 buttons instead of sliders; weights can exceed 100%. The executive deck sits outside `src/app` and is unreachable. |
| PromptForge and Axiom workbenches | Inline demos | Several controls do nothing. Axiom computes no contrast. |
| Trilingual | Locale JSON has parity (112 keys each) | 112 keys is a small fraction of the copy. Most text is inline in components. |

### 1.2 Measured findings

| Area | Finding | Evidence |
| :--- | :--- | :--- |
| Type sizes | About 650 hand-written sizes (`text-[10px]` and similar) across 58 files, in 26 distinct values, on top of 12 Tailwind steps | 150 uses of 10 px, 126 of 11 px, 12 below 10 px |
| Type tokens | The fluid tokens `--text-hero` … `--text-h4` are each referenced once in components. The `Text` primitive is used only on the `/design` showcase | grep of `src/**/*.tsx` |
| Small text | 13–15% of visible characters on Home and the hub are under 12 px; 19–25% inside the mobile prototypes | computed styles, both widths |
| Sizes per page | 9–14 distinct sizes on every page sampled at 1440 px | computed styles |
| Weight | `font-bold` is the most used weight class (436), ahead of semibold (319) and medium (222) | grep |
| Mono | `font-mono` appears 207 times and `uppercase` 136 times. Mono carries 15–18% of text on Home, the hub and the portal | grep, computed styles |
| Line length | Blog body is 36 em wide (about 72 characters). Axiom's lead paragraph is 53 em at 18 px (about 105). A 14 px paragraph on Home runs 46 em (about 92) | computed styles at 1440 px |
| Refinements | No `text-wrap: balance` or `pretty` anywhere. `tabular-nums` used 5 times. One measure constraint in the whole codebase | grep |
| Theme logic | 636 theme ternaries in 30 files, almost all in `/mobile` and `PodcastPlayer` | grep |
| Touch targets | At 375 px, 62% of interactive elements on Home, 75% on the hub and all 29 in the portal are under 40 px in one dimension | bounding boxes |
| Layout | `xl:` is used 16 times, `2xl:` never, container queries never | grep |
| Accessibility | Zero `aria-*` or `role` attributes in any mobile app view. Sheets have no dialog role or focus trap | subagent audit |
| Credibility | Intelligence by Design states "−40%" in the headline and "125 → 20 min, −84%" in the demo. Several studies show round placeholder percentages | `IntelligenceByDesignClient.tsx:116,124,151` |
| Hygiene | 13 build and lint logs and 128 SEO audit reports are tracked in git. No tests, no CI | `git ls-files` |
| Assets | `public/audio` and `public/podcasts` hold 88 MB, including `.wav` files. 9 images exceed 400 KB | `du` |

The conclusion that shapes everything below: **the next step is not more surface redesign. It is making the foundations binding, then letting each surface inherit them.** Typography is where that gap is widest and most visible, so it leads.

---

## 2. Strategy in five commitments

1. **Typography carries the identity.** Colour and glass effects are available to anyone. A disciplined, recognisable type voice across three scripts is not. Every surface is judged first on its type.
2. **One house, many rooms.** The site has one voice. Case studies may tint it. Prototype apps may replace it entirely, but only inside their frame (§5).
3. **Three contexts, three scales.** Reading pages, product UI and device prototypes have different typographic needs. Each gets its own scale; none borrows from another (§3.3).
4. **Rules are enforced by tooling, not by review.** A token nobody is forced to use is a suggestion. Lint rules, a restricted Tailwind theme and visual snapshots make the system binding (§3.9, §8).
5. **Proof over polish.** Every number shown is sourced or labelled as illustrative. Every control in a demo does something. A smaller honest demo beats a larger decorative one.

---

## 3. Typography system

### 3.1 Diagnosis

The fonts changed; the typography did not. Three problems account for nearly everything in §1.2:

- **No binding scale.** Sizes are chosen per element, so hierarchy differs from page to page and 38 sizes are in circulation.
- **Hierarchy by weight and caps.** With sizes this close together (10, 11, 11.5, 12, 13, 14), emphasis falls to bold, uppercase and monospace. All three are overused as a result, and the page reads as uniformly loud.
- **One scale for three jobs.** The same ad hoc sizes serve essays, an admin portal and simulated iOS screens. None of the three is right.

### 3.2 Families and roles

Keep the four families already loaded. They are well chosen; they need roles and limits.

| Role | Family | Used for | Not used for |
| :--- | :--- | :--- | :--- |
| **Display** | Plus Jakarta Sans (variable, 200–800) | Page titles, section headings, pull quotes, the hero statement | Anything under 18 px; body text; UI labels |
| **Text** | Inter (variable, `wght` 100–900, `opsz` 14–32) | Body, UI, captions, navigation, forms | Headings above 32 px |
| **Mono** | JetBrains Mono (variable, 100–800) | Code, prompts, tickers, table numerals, keyboard hints, the kicker | Running text; more than one line; decoration |
| **Arabic** | IBM Plex Sans Arabic (static 400–700) | All Arabic text, headings and body | — |

**Rename the variables in Phase 1.** `--font-poppins` currently resolves to Plus Jakarta Sans and `--font-roboto` to Inter. Rename to `--font-display`, `--font-text`, `--font-mono`, `--font-arabic`, keep the old names as aliases for one release, then delete them. Remove the stray `--font-geist-*` references.

**Add one indirection: `--font-reading`.** Alias it to `--font-text` today and use it only for article and case-study prose. It costs nothing and lets a reading serif be trialled later (Source Serif 4 and Newsreader both have optical-size axes and are available through `next/font`) without touching a component. Recommendation: do not add a fifth family now. Earn it after the scale is in place (decision D1, §10).

**Loading:**

- Request Inter with `axes: ['opsz']`. It is currently loaded without the optical-size axis, so 12 px captions and 32 px headings use the same drawing.
- Add `latin-ext` to the three Latin families. Finnish itself is covered by `latin`, but names and loanwords (š, ž) are not.
- IBM Plex Sans Arabic has no 800. Headings are set at 800 today, so Arabic silently renders at 700. Set Arabic headings to 700 explicitly and make that the designed weight.
- Preload Display and Text only. Mono and Arabic load on demand (`preload: false`), Arabic only when `lang="ar"`.
- Turn on Inter's features once, globally, using the set the masterplan names (`cv02`, `cv03`, `cv04`, `cv11`), and add `'tnum', 'zero'` in the data utility class.

### 3.3 Three scales

#### A. Editorial scale — Home, blog, case-study prose, hub

Fluid between 375 px and 1440 px. The current tokens use a bare `vw` middle value (`clamp(3rem, 6vw, 5rem)`), which does not respond to browser zoom. These use `rem + vw`, which does.

| Token | Size (375 → 1440) | `clamp()` | Line height | Tracking | Weight | Family |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display` | 40 → 72 | `clamp(2.5rem, 1.796rem + 3.005vw, 4.5rem)` | 1.04 | −0.035em | 700 | Display |
| `h1` | 32 → 48 | `clamp(2rem, 1.648rem + 1.502vw, 3rem)` | 1.1 | −0.03em | 700 | Display |
| `h2` | 24 → 32 | `clamp(1.5rem, 1.324rem + 0.751vw, 2rem)` | 1.18 | −0.02em | 600 | Display |
| `h3` | 20 → 24 | `clamp(1.25rem, 1.162rem + 0.376vw, 1.5rem)` | 1.25 | −0.015em | 600 | Display |
| `h4` | 18 | fixed | 1.35 | −0.01em | 600 | Display |
| `lead` | 18 → 20 | `clamp(1.125rem, 1.081rem + 0.188vw, 1.25rem)` | 1.5 | 0 | 400 | Text |
| `reading` | 17 → 19 | `clamp(1.0625rem, 1.019rem + 0.188vw, 1.1875rem)` | 1.7 | 0 | 400 | Reading |
| `body` | 16 | fixed | 1.6 | 0 | 400 | Text |
| `body-sm` | 14 | fixed | 1.5 | 0 | 400 | Text |
| `caption` | 13 | fixed | 1.45 | +0.005em | 400 / 500 | Text |
| `micro` | 12 | fixed | 1.35 | +0.01em | 500 | Text |
| `kicker` | 12 | fixed | 1.3 | +0.12em, uppercase | 500 | Mono |
| `metric` | 28 → 40 | `clamp(1.75rem, 1.486rem + 1.127vw, 2.5rem)` | 1.0 | −0.02em | 600 | Text, tabular |

Thirteen roles, and a page should use no more than eight of them. **12 px is the floor on the site.** Nothing renders smaller.

#### B. Interface scale — portal, workbenches, studio chrome, dense site UI

Fixed sizes. Product UI should not reflow its type with the viewport.

| Token | Size / line | Weight | Use |
| :--- | :--- | :--- | :--- |
| `ui-title` | 20 / 28 | 600 | View titles |
| `ui-heading` | 16 / 24 | 600 | Panel and card headings |
| `ui-body` | 14 / 20 | 400 | Default text, table cells |
| `ui-label` | 13 / 18 | 500 | Buttons, tabs, form labels |
| `ui-meta` | 12 / 16 | 400 / 500 | Timestamps, helper text, badges |
| `ui-data` | 13 / 18 | 500, Mono, tabular | Table numerals, ids, tickers |
| `ui-metric` | 28 / 32 | 600, tabular | KPI values |

#### C. Device scales — inside the phone frames only

Today the prototypes are set in Inter at 10–15 px, with a fifth to a quarter of text under 12 px. No iOS or Android app looks like that, and it undercuts the fidelity the prototypes exist to prove. Use each platform's own scale, by name.

| iOS (Dynamic Type, default size) | pt | | Android (Material 3) | sp |
| :--- | :--- | :--- | :--- | :--- |
| Large Title | 34 | | Headline Large / Medium / Small | 32 / 28 / 24 |
| Title 1 / 2 / 3 | 28 / 22 / 20 | | Title Large / Medium / Small | 22 / 16 / 14 |
| Headline (semibold) | 17 | | Body Large / Medium / Small | 16 / 14 / 12 |
| Body | 17 | | Label Large / Medium / Small | 14 / 12 / 11 |
| Callout / Subheadline | 16 / 15 | | | |
| Footnote | 13 | | | |
| Caption 1 / 2 | 12 / 11 | | | |

- **Floor inside a frame is 11**, the smallest step either platform defines. The 7–10 px text goes.
- **iOS font stack:** `-apple-system, 'SF Pro Text', var(--font-text)`. On Apple hardware this renders in San Francisco; elsewhere it falls back to Inter, which is close in proportion.
- **Android font:** Roboto Flex (available through `next/font`, with an optical-size axis), loaded only on Android routes. Google Sans Flex would be closer to Material 3 Expressive, but it is not in the installed `next/font` catalogue; check its licence and availability before relying on it (decision D4).
- Body at 17 on iOS and 16/14 on Android is one of the clearest differences between the platforms. Showing it is part of the case.

### 3.4 Weight

Three weights per family, each with a job.

| Weight | Job |
| :--- | :--- |
| 400 | All running text |
| 500 | Labels, emphasis inside UI, captions that must stand out |
| 600 | Headings from `h2` down, buttons, KPI values |
| 700 | `display` and `h1` only |

Retire 800 and 900 (51 uses today). Bold inside a paragraph is 600, not 700. Most of the 436 `font-bold` uses become 600 or disappear once size does the work.

### 3.5 Spacing, case and measure

- **Tracking is tied to size**, not chosen per element: negative for display sizes, zero for body, slightly positive under 13 px. It lives in the token, so `tracking-*` classes are not written by hand.
- **Uppercase is reserved for the kicker**, 12 px and one line. Badges, buttons, table headers and metadata use sentence case.
- **One kicker per section at most.** Mono outside code, data and the kicker is not allowed. This alone should take mono from roughly 16% of the homepage to under 5%.
- **Measure:** `reading` text 60–72 characters (`max-inline-size: 68ch`); `lead` 45–60 (`52ch`); card descriptions 35–50. No paragraph on the site is unconstrained. Fixes Axiom, Home and the other long lines listed in §1.2.
- **Phone reading size is 17 px, not 18.** At 375 px the article body is 18 px and about 37 characters per line. Dropping one pixel gives roughly 40 and fewer ragged breaks.
- **Wrapping:** `text-wrap: balance` on all headings and kickers; `text-wrap: pretty` on prose.
- **Hyphenation:** `hyphens: auto` for `:lang(fi)` prose and card text. Finnish compounds break layouts on narrow cards without it. Off for headings above `h3`, off for English.
- **Vertical rhythm:** paragraph spacing 1em in prose. Headings sit closer to what follows than to what precedes: `h2` 2.5em above and 0.75em below, `h3` 2em and 0.5em.
- **Numerals:** `tabular-nums` on everything that updates, aligns or compares — KPIs, tables, tickers, timestamps, reading time, audio position. Slashed zero in mono.

### 3.6 Arabic

Arabic is not a translated skin on the Latin system. It needs its own values for most of the above.

| Property | Latin | Arabic |
| :--- | :--- | :--- |
| Tracking | per token | **always 0**; letter-spacing breaks joined letterforms |
| Uppercase | kicker only | never; the kicker becomes Plex Arabic 500 at 13 px |
| Italic | allowed for emphasis | never; use weight 600 or colour |
| Size | per token | ×1.06 on `body` and below, ×1.0 on headings |
| Line height | per token | `reading` 1.85, `body` 1.75, headings +0.12 over Latin |
| Heading weight | 600 / 700 | 600 / 700; never synthesised 800 |
| Measure | 68ch | 60ch; Arabic words are shorter but the script is denser |
| Numerals | lining | Western digits (already set through `ar-u-nu-latn`) |

Mixed text: Latin runs inside Arabic (product names, code, tickers) are wrapped in `<bdi>` and fall through to Inter by listing it after Plex Arabic in the stack. Mono blocks stay `dir="ltr"`. The global rule at `globals.css:27` sets `line-height: 1.72` on `:root:lang(ar)`; replace it with the per-token values above so headings are not set as loosely as body.

### 3.7 Type as a project voice

Individual projects can have a voice without new fonts, using three levers the system already owns:

- **Display treatment:** weight (600 or 700), tracking (−0.04em tight and confident, or −0.01em open and calm), and case.
- **Numeral style:** mono tabular for data-led projects, proportional for narrative ones.
- **Kicker style:** mono uppercase (default), or sentence-case Text for warmer projects.

These are set per project next to the accent colour (§5.2). The body text never changes.

### 3.8 Migration map

| Today | Becomes |
| :--- | :--- |
| `text-[7px]` – `text-[9px]` (12 uses) | Removed. The element is redesigned or dropped. |
| `text-[10px]`, `text-[11px]` on the site | `micro` (12) |
| `text-[10px]`, `text-[11px]` in device frames (about 250) | Caption 2 / Label Small (11) |
| `0.72rem` kicker (11.5 px) | `kicker` (12) |
| `text-[12px]`, `text-xs` | `micro` or `ui-meta` |
| `text-[13px]` | `caption` or `ui-label` |
| `text-[14px]`, `text-sm` | `body-sm` or `ui-body` |
| `text-[15px]` – `text-[17px]` in device frames | Subheadline / Callout / Body by platform |
| `text-[18px]`, `text-lg` | `lead` or `h4` by role |
| `text-xl` – `text-9xl` on headings | `h3` … `display` by semantic level |
| `font-extrabold`, `font-black` | 700 on `display`/`h1`, otherwise 600 |

About 460 of the roughly 650 arbitrary sizes are in `/mobile`, so that area is migrated with the app rebuild in Phase 5 rather than by codemod. The remaining 190 are a Phase 1 task.

### 3.9 Making it binding

1. **Tokens** in `tokens.css` as composite roles (`--type-h2-size`, `-line`, `-track`, `-weight`).
2. **Utilities**: one class per role (`type-h2`, `type-reading`, `type-ui-label`) that sets all four properties together, so size cannot be applied without its line height and tracking.
3. **Primitives**: extend the existing `Text` component to the full role list, add `Heading` with a separate `level` (semantics) and `size` (appearance), and `Prose` for long-form content.
4. **Tailwind**: restrict `theme.fontSize` to the role names so `text-sm` and friends stop resolving outside `/mobile`.
5. **Lint**: add `design-system/no-arbitrary-type` beside the two existing custom rules. It rejects `text-[…px|rem]`, `tracking-[…]`, `leading-[…]`, `font-extrabold`, `font-black`, and `uppercase` outside the kicker utility.
6. **Specimen**: a `/design/typography` page showing every role in all three scripts and all three themes, with the measured character count per line. It doubles as the visual-regression baseline.
7. **Budgets** in CI (§9): sizes per page, share of text under 12 px, share of mono.

---

## 4. Design system beyond type

The masterplan covers colour, surfaces and motion. These are the parts it does not specify.

### 4.1 Layout and breakpoints

| Tier | Width | Tailwind | Grid | Margins | Behaviour |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Compact** | < 640 | base | 4 columns, 16 gutter | 20 | One column. Bottom-anchored navigation and actions. Sheets instead of popovers. |
| **Medium** | 640 – 1023 | `sm`, `md` | 8 columns, 20 gutter | 32 | Two columns where content allows. Side rails collapse to icons or sheets. |
| **Expanded** | 1024 – 1439 | `lg`, `xl` | 12 columns, 24 gutter | 48 | Full layouts. Sticky side rails. Hover affordances. |
| **Wide** | ≥ 1440 | `2xl` (set to 1440) | 12 columns, 24 gutter | auto, max 1280 content | Adds, never stretches: compare mode, margin notes, a second rail. |

- **Content widths:** prose 68ch; standard page 1120 px; wide (hub, portal) 1280 px; full-bleed only for the stage and hero media.
- **Container queries** for anything reused at different widths: hub cards (one, two or three per row), the prototype stage (page, embed, compare) and KPI tiles. There are none today, which is why the stage uses fixed 640–780 px heights.
- **Spacing:** the `--space-*` scale already exists. Section rhythm is fixed at three steps — 64, 96 and 128 px on expanded; 48, 64 and 80 px on compact — instead of per-section padding.
- **Radius:** four values in use — 8 (controls), 16 (cards), 24 (panels and stages), full (pills). The current 32 px card radius is heavy on compact screens; drop cards to 16 there.

### 4.2 Touch and pointer

- Minimum interactive size 44 × 44 px on compact and medium, 32 × 32 px with 8 px spacing on pointer devices. WCAG 2.2 AA requires 24 × 24; 44 is the platform norm and the target here.
- Visual size and hit area are separate. Small pills keep their look and gain padding or a `::before` hit area.
- Hover is never the only way to reach something. Tooltips have a focus equivalent; hover previews have a tap equivalent.

### 4.3 Component inventory

| Layer | Components | State |
| :--- | :--- | :--- |
| **Primitives** | Text, Heading, Prose, Button, IconButton, Link, Input, Select, Toggle, Badge, Tabs, Tooltip, Modal, Sheet, Popover, Skeleton, Divider, Avatar | Most exist in `ui/`. Missing: Heading, Prose, Sheet, Popover, IconButton. Tooltip needs `useId`. |
| **Editorial** | Kicker, PageHeader, Callout, PullQuote, Figure, MarginNote, CodeBlock, StatRow, Byline, TableOfContents, ReadingProgress, NextPrev | TOC and ReadingProgress exist. The rest are embedded in `BlogContent` and need extracting. |
| **Case study** | CaseHero, ChapterRail, Chapter, DecisionRecord, TradeoffMatrix, BeforeAfter, MetricBlock (with source), PrototypeStage, ArchitectureExplorer, NextCase | Hero, Section and Stage exist. Others are new. |
| **Application** | AppShell, Rail, Toolbar, DataTable, Drawer, CommandMenu, KPI, EmptyState, Toast | Inline in `WorkflowPortalApp`. Extract when the second desktop app needs them. |
| **Device** | DeviceFrame, PlatformHeader, PlatformTabBar, PlatformSheet, PlatformList, PlatformControl | Only `PlatformBottomNav` exists. |

Every component has the same definition of done: all states (default, hover, focus-visible, pressed, disabled, loading, empty, error), three themes, both directions, compact and expanded, reduced motion, and an entry on `/design`.

### 4.4 Icons

Two systems are in use: 295 `<Icon>` references that map Material names to a Font Awesome duotone kit, and 53 direct `MaterialSymbol` references. Standardise on `<Icon>`, migrate the 53, and remove the Material Symbols font and its Tailwind plugin. Icon sizes follow the text they sit beside: 16 with 13–14 px text, 20 with 16–18 px, 24 standalone. Device frames are the exception: SF-style glyphs on iOS and Material Symbols on Android are part of platform fidelity, loaded only on those routes.

### 4.5 Colour and theme, two additions

- **A fourth semantic layer for projects** (§5.2), so project colour never leaks into the site's own tokens.
- **Contrast for text on media.** Case-study heroes place titles over photographs with a flat dark overlay, and the result is dim in the Cosmic theme. Use a scrim token with a tested minimum of 4.5:1 for the title, or move the title off the image on compact screens.

---

## 5. Identity architecture

The brief asks for consistency across the ecosystem while individual projects keep their own identities. Without a rule, that turns into either sameness or a relapse into fragmentation. The rule is three levels of expression.

### 5.1 Three levels

| Level | Where | What may change | What may not |
| :--- | :--- | :--- | :--- |
| **1 · House** | Shell, Home, blog, audio, lab, hub, `/design` | Nothing. One type voice, one accent per theme. | — |
| **2 · Tinted** | Each case-study page and its hub card | Project accent, display treatment, kicker style, cover art, one motif | Body type, navigation, layout grid, component shapes, theme surfaces |
| **3 · Sovereign** | Inside a device frame or app shell | Everything: name, mark, palette, platform typography, tone of voice | Nothing outside the frame. Studio chrome stays Level 1. |

The frame is the border. A visitor always knows whether they are reading Ali's site or using one of the products.

### 5.2 Level 2 mechanics

A case-study root sets `data-project="<slug>"`, which scopes a small token set: `--project-accent`, `--project-accent-contrast`, `--project-tint` (a 6–10% surface wash), `--project-display-weight`, `--project-display-track` and `--project-kicker`. Each accent is defined three times, once per theme, and must pass 4.5:1 against that theme's surface.

Allowed uses: the hero kicker and rule, key metrics, chart series one, the stage outline, the chapter rail's active marker, the hub card's hover edge. Not allowed: body text, links in prose, buttons outside the stage, navigation. `CaseStudySection` already accepts an `accent` prop and discards it; this gives it something to do.

### 5.3 Proposed project identities

Starting points for review, not final palettes.

| Project | Character | Accent family | Type voice | Motif |
| :--- | :--- | :--- | :--- | :--- |
| Workflow Platform | Calm enterprise | Cobalt | 600, open tracking; sentence-case kicker | Lanes |
| Market Intelligence | Institutional terminal | Amber on graphite | Mono tabular numerals lead | Sparkline |
| Career Coach | Warm, encouraging | Coral | 600, open; sentence-case kicker | Match ring |
| Healthcare Prioritization | Clinical clarity | Teal | 600, neutral | Priority matrix |
| Inclusive Design System | Maximum legibility | Ink with focus yellow | 700, generous size | Focus ring |
| Game Strategy | Playful, systemic | Magenta | 700, tight | Economy curve |
| PromptForge | Workbench | Orange on graphite | Mono kicker and labels | Split pane |
| Axiom | Blueprint | Cyan | 600, tight; mono tokens | Token grid |
| Delegate | Measured trust | Green-to-amber scale | 600, neutral | Dial |
| Intelligence by Design | Telemetry | Violet | Mono tabular numerals | Before/after bars |
| Prompt as UX | Conversational | Soft blue | 600, open; sentence-case kicker | Turn pair |

Covers are currently stock photographs, several reused in style. Replace them with a generated cover system: project motif, project accent, project name set in the display face. It is cheaper to maintain, consistent, legible at card size and unmistakably the site's own.

### 5.4 Level 3: the apps

None of the three mobile apps has its own accent or mark; all use the site's `--primary` and Ali's portrait as the user avatar, and Market Intelligence shows "Ali Al-Zuhairi" in its header. Each app gets a product name, a simple mark, its own palette for light and dark, the platform type scale from §3.3 C, and fictional users. The site's three themes stop applying inside the frame: apps follow light and dark only, as real apps do. The studio chrome around the frame keeps the site theme.

---

## 6. Surface strategies

Only what the masterplan does not already settle, or what the audit changes.

### 6.1 Main website

- **Home.** Fourteen sizes on one page become eight. The four stat tiles and the flagship cards each carry a kicker; keep one per section. The hero paragraph and the 14 px explanatory paragraphs get measures. On compact screens the first viewport is the statement, one line of support and one primary action; the secondary action and `⌘K` hint move below.
- **Navigation.** Compact: a bottom bar with four destinations (Work, Writing, Listening, Lab) and a menu sheet for theme, language and search. The current top controls are under 40 px.
- **Footer** becomes the colophon: typefaces, build, languages, last updated. A site about craft should state its materials.
- **Delete** `HomeClassic`, `HomeDesignSwitch`, the unused hero variants, `WorkExperienceWizard` and the code only they reach.

### 6.2 Blog

- **Authoring.** The body parser splits on the word "chapter" anywhere in the text (`BlogContent.tsx:20`) and assigns icons by keyword. Move to MDX, or typed blocks, with explicit components. Each post gets ISO dates (the Arabic post currently emits today's date in `<time>` because the localised string cannot be parsed), a category, an optional `audio` field and a `related` list. The audio map hard-coded in two components moves into this data.
- **Index.** The lead essay is whichever post is first in the array. Sort by date and add an explicit `featured` flag. With five posts, drop search and eight topic chips for a short topic list; restore them past about twelve posts.
- **Article.** Chapter headings are centred cards with a numbered tile; on a phone the heading collides with the floating back-to-top button. Return headings to left-aligned text in the prose column with a small numeral. Add next and previous, two related posts, Article structured data and a reading-time-remaining indicator. Only one `h1` per page (there are two today).
- **Reading mode.** The article page is where a quieter surface matters most. In all three themes the prose column sits on the calmest surface tier with no gradient behind text.
- **Language coverage** is shown honestly: the index marks which languages each post exists in, rather than falling back silently.

### 6.3 Audio

One engine: the existing `AudioPlayerContext` and mini-player. `ui/AudioPlayer.tsx` (1,108 lines) is replaced on the episode page by a full-size view of the same context. `PodcastPlayer.tsx` (1,237 lines) is deleted with `HomeClassic`. The 88 MB of audio is transcoded to a streaming-friendly format (AAC or Opus, mono, about 64 kbps for speech); the `.wav` files leave the repository.

### 6.4 Prompt Lab

The lab works. Reconcile the "30+ blueprints" claim with the five that exist, either by writing more or changing the claim. Set prompt bodies in Mono at `ui-body` with a 72-character wrap. Sixty percent of the page is mono today, which is right for the prompt and wrong for its description.

### 6.5 Portfolio hub

- Data moves out of `page.tsx` into the content layer. The unused card fields (`gradient`, `status`, `tags`, `date`) are either rendered or removed.
- Tier and search state go in the URL so a filtered view can be shared.
- Platform pills show an "opens in new tab" icon but navigate in place; make the icon true or remove it.
- Flagship cards become wider and carry a live or recorded preview. Tier 2 and 3 cards are typographic: project motif, name, one-line outcome.
- Compact: one column, covers at 16:9, metric chips reduced to the single strongest number.

### 6.6 Case studies

One anatomy (the masterplan's six chapters), with the differences coming from §5 and from each study's own artefact.

| Study | Keep | Change |
| :--- | :--- | :--- |
| **Workflow Platform** | Stage with portal, iOS, Android | Remove the four "100%" bars and the generic Discover/Define/Develop/Deliver row. Add the decisions that shaped the portal. Redirect `/collaboration`. |
| **Market Intelligence** | Trust and citation material | Prototypes appear twice (section 3 and section 7); keep the stage. Resolve "In Progress" against "Published". Replace the animated percentage bars. |
| **Career Coach** | Personas, AI capabilities | Resolve "inProgress" user testing. Fix `space-x-*` for RTL. |
| **Healthcare** | Simulator | Move the simulator before Outcomes. Sliders with weights normalised to 100%. Bring the deck into the route tree and link it. Add the missing social image. |
| **Inclusive Design System** | Principles, system detail | It has no interaction at all. Add the audit sandbox it promises. Source or drop the "100% WCAG" claims. |
| **Game Strategy** | Persona switcher | Ten sections is too many; merge to six. Add the economy visuals the hub card promises. |
| **PromptForge** | Split-pane workbench | Wire up the dead controls. Expand section 2 beyond one paragraph. |
| **Axiom** | Inspector | Compute real contrast. Make zoom a real 200%. Add the remediation view. |
| **Delegate** | Autonomy dial | Add consequences to each setting: what the agent does, what the human sees. |
| **Intelligence by Design** | Before/after | Fix the contradictory numbers. Let the toggle wrap on compact. |
| **Prompt as UX** | Comparator | Tie to the Prompt Lab with real examples. |

Across all eleven:

- **Numbers.** Every metric has a `source` field: measured, estimated or illustrative. The component renders illustrative figures with a visible label. This is the single most important credibility fix on the site (decision D2).
- **Chapter rail.** On expanded screens, a sticky left rail lists chapter names with the active one marked in the project accent. On compact, it collapses to a top bar showing the current chapter and a sheet of the rest.
- **Stage on compact.** A 780 px phone frame inside a phone page is a scroll trap. Show a poster with one action, "Open prototype", which opens the app full-screen with a clear way back.
- **Localisation.** Section kickers and auto-generated ids currently assume English; ids come from stable keys, not translated titles.

### 6.7 Mobile prototype apps

The largest gap between claim and delivery. The site says "native iOS 26 Liquid Glass" and "Android 16 Material 3 Expressive"; the code shares one component tree with different corner radii.

1. **Rebuild on platform primitives** — header, tab bar, sheet, list row, segmented control and chip, each with an iOS and an Android implementation behind one interface. Views are written once against the interface.
2. **Type and colour** from §3.3 C and §5.4. This removes most of the 636 theme ternaries, because apps stop supporting the Cosmic theme.
3. **State in the URL** (`?tab=…&theme=…`), so switching OS keeps the visitor's place and compare mode can stay in sync.
4. **One mount.** The studio renders children twice and hides one copy with CSS. Render once and change the wrapper.
5. **Safe areas and viewport units** throughout; the apps must be usable on a real phone.
6. **Accessibility from zero:** tab bars with proper roles and current state, sheets as dialogs with focus trapped and returned, labelled icon buttons, a reduced-motion path.
7. **Intro.** Non-blocking: the app is visible immediately, with the tour as an overlay the visitor chooses. Remember the choice in `localStorage`, not per session.
8. **Studio controls** gain light/dark for the app, and the "Case Study" link respects the current locale instead of `/en`.

Order: Workflow first (it shares a stage with the portal and has the most views), then Market Intelligence (a single 1,100-line file that bypasses the shared theme), then Career Coach.

### 6.8 Desktop applications

- **Workflow portal.** Copilot closed by default below expanded; a full-height sheet on compact. `popstate` handling so Back works. Search available at every width. Then the masterplan's table features: sort, filter, selection, detail drawer. Set it entirely in the Interface scale.
- **Healthcare workbench and deck.** Move `src/task/app/presentation` into the route tree, theme it with tokens, and link it from the case study.
- **PromptForge and Axiom.** Smaller and real beats larger and staged. Axiom's contrast check should run the same function the `/design` page uses.
- **`/design`.** At 3,501 lines it is the largest file in the repository. Split by topic, starting with the typography specimen (§3.9), which is needed in Phase 1 regardless.

---

## 7. Adaptive behaviour by surface

| Surface | Compact | Medium | Expanded | Wide |
| :--- | :--- | :--- | :--- | :--- |
| **Shell** | Bottom bar, menu sheet | Top bar, condensed | Floating top bar with `⌘K` | Same |
| **Home** | Single column; statement first | Two-column bento | Full bento, portrait beside statement | Same, capped at 1280 |
| **Blog index** | List with thumbnails | Two-column cards | Lead essay plus two columns | Lead plus three |
| **Article** | Prose only; TOC in a sheet; share at the end | Prose with TOC in a collapsible top bar | Prose with sticky TOC rail | Adds margin notes |
| **Hub** | One column | Two columns | Flagship row plus three columns | Same |
| **Case study** | Chapter bar; stage as poster | Chapter bar; stage inline, one device | Chapter rail; stage inline | Adds iOS and Android side by side |
| **Device studio** | App full-screen, floating exit pill | Framed device, controls below | Framed device, controls above | Compare mode |
| **Portal** | Tab strip, cards instead of tables, Copilot sheet | Icon rail, tables scroll | Full rail, table, drawer | Table plus persistent inspector |
| **Workbenches** | Stacked panes with a pane switcher | Stacked | Split pane | Split pane with inspector |

Two rules sit above the table. Content order never changes between tiers, only arrangement. And no feature is desktop-only without a stated compact equivalent; compare mode's equivalent is the OS switch.

---

## 8. Engineering foundations

| Item | Why | Phase |
| :--- | :--- | :--- |
| **Content layer** `src/content/{blog,portfolio,audio,prompts}` with typed schemas and per-locale files | Unblocks Arabic, removes inline copy, makes the hub, `⌘K`, sitemap and related links read from one source | 2 |
| **Hydration fixes**: `useId` in Tooltip; ISO dates in blog data | Errors on every page today | 0 |
| **Dead code removal** (about 2,650 lines plus `PodcastPlayer` and `src/podcast`) | Halves the surface the type migration must touch | 0 |
| **Repository hygiene**: untrack 13 logs and 128 audit reports; consolidate 13 status docs in `src/docs` | Noise in every diff and search | 0 |
| **CI**: lint, type-check, locale check, build | Nothing guards `main` today | 0 |
| **Playwright**: smoke test per route and locale; visual snapshots of the type specimen and six key pages at 375 and 1440 | The only practical way to hold a type system across three themes and three scripts | 1 |
| **Budget script** reusing the audit measurements in §1.2 | Turns this document's findings into regressions that fail a build | 1 |
| **Metadata**: `generateMetadata` on the portal, Arabic metadata on all case studies, the missing healthcare image, Article and CreativeWork structured data | Gaps found in the audit | 2–4 |
| **Media pipeline**: responsive images at build time; transcoded audio | Static export has no runtime optimisation | 3 |
| **Code splitting**: prototypes and workbenches load on interaction or when scrolled into view | Case-study prose should paint without waiting for an app | 4–6 |

---

## 9. Roadmap

Re-baselined from the masterplan's seven phases. The sequence changes for one reason: surfaces were redesigned before the foundations were binding, so the foundations come first now, and the surface phases become mostly adoption.

### 9.0 Progress

Last updated 7 Dec 2026 (second pass the same day). Measurements are from rendered pages in the Cosmic theme, `en`, at 1280 px unless a width is given.

| Phase | Status | Where it stands |
| :--- | :--- | :--- |
| **0 · Stabilise** | Done, one item open | Committed in `e0434a8`. Open: a console sweep of every route. The unused files were removed in Phase 3. |
| **1 · Type and foundations** | Built, awaiting review | Committed in `d8faa42`. Five of six exit criteria met; the sixth is the specimen review, which is yours. One case study is over the size limit. |
| **2 · Content layer** | Done | Committed in `fb2827d`. All three exit criteria met. Case-study body copy stays inline until Phase 4. |
| **3 · Reading surfaces** | Built, one criterion not met | In the working tree, not committed. Three of four exit criteria met. The fourth, Lighthouse 95+, is met except for performance, where mobile scores 40–62. |
| **4 · Portfolio** | In progress | In the working tree, not committed. The kit, the hub and the first flagship (Workflow) are done; ten studies still run on their own components. One exit criterion met, one met in part, one not met. |
| **5 · Mobile apps** | Built, awaiting review | In the working tree, not committed. All three apps are on the device kit: Lanes, Meridian (Market Intelligence) and Stride (Career Coach). All five exit criteria met in a browser; a real phone and a screen reader are still to do. See "Phase 5 · second pass". |
| **6 · Desktop apps** | In progress | In the working tree, not committed. The Workflow portal is rebuilt as Lanes for the web. Healthcare, PromptForge, Axiom and the `/design` split are not started. |
| **7** | Not started | |

#### Phase 0 · Stabilise

- [x] Hydration fixes: `Tooltip` ids use `useId`; blog dates stored as ISO and formatted per locale in UTC.
- [x] Dead code deleted: 2,940 lines across 16 files (`HomeClassic`, `HomeDesignSwitch`, the hero variants, `WorkExperienceWizard` and what only they reached).
- [x] `/portfolio/collaboration` redirects to `/portfolio/workflow`; sitemap updated.
- [x] Portal Copilot closed by default below 1024 px.
- [x] Device Studio mounts the app once (was twice).
- [x] The conflicting −40% and −84% figures on Intelligence by Design are both labelled illustrative. Decision D2 (which figures are measured) is still open, and the section title and intro still describe the numbers as validated.
- [x] 13 build and lint logs and `seo/reports` untracked and git-ignored.
- [x] CI workflow added (`.github/workflows/ci.yml`): text, locales, lint, type-check, build.

| Exit criterion | Result |
| :--- | :--- |
| Zero console errors on any route | Partly verified. The two known hydration errors are gone on the routes tested; a sweep of every route has not been run. |
| Repository has no unused components | Met in Phase 3. `PodcastPlayer.tsx`, `hooks/useScreenAwareDropdown.ts`, `utils/unsplash.ts`, `utils/touchUtils.ts` and `types/collaboration.ts` were removed there. |
| CI green on `main` | Not verified. The workflow exists; the same five checks pass locally. |

#### Phase 1 · Type and foundations

- [x] **Type tokens** (`src/design-system/tokens.css` §3): role families, the editorial and interface scales, measures, and a separate Arabic set. The old `--font-poppins` / `--font-roboto` / `--font-tajawal` names remain as deprecated aliases.
- [x] **Utilities** (`src/design-system/typography.css`): `type-*` roles, `nums-tabular`, `measure-*`, plus global rules for balanced headings, Finnish hyphenation and Arabic.
- [x] **Primitives**: `Text` (rewritten), `Heading`, `Prose`; registered in the component registry.
- [x] **Font loading**: Inter with the optical-size axis, `latin-ext` on the Latin faces, Arabic and Mono not preloaded, neutral variable names.
- [x] **Lint rule** `design-system/no-arbitrary-type`, set to error: hand-picked sizes, weights above 700 and typeface names. Zero violations; one documented exception (a decorative quote mark).
- [x] **Specimen** at `/design/typography`: every role in English, Finnish and Arabic, with the computed values printed beside each sample.
- [x] **Migration** outside `/mobile`: 118 sizes onto roles, 13 icon sizes onto icon tokens, 37 kicker overrides removed, 26 weights brought down to 700 or onto a named step.
- [x] **Home** on the editorial scale; **shell** (navigation, footer) on the interface scale. Card-level kickers on Home became quiet labels, leaving one kicker per section.
- [x] **Touch targets**: the two smaller button sizes grow to 44 px on small screens and touch devices; footer links, theme and language switches and the mobile sheet links are 44 px below 768.
- [x] **Breakpoint tiers**: `2xl` now starts at 1440. **Container queries** on the hub card (image moves beside the text from 36rem) and the prototype stage (layout and frame height follow the stage's own width).
- [x] **Icons**: 45 `MaterialSymbol` references moved to `Icon`; the unused Material Symbols Tailwind config removed. Two references remain inside device prototypes, as §4.4 intends.
- [x] **Project tokens** (`src/design-system/projects.css`, `ProjectScope`): all 11 case studies carry `data-project`. 33 accents (11 projects × 3 themes), each checked at 4.5:1 or better against its theme's background and both surface levels. Used so far by the kicker, the section marker and rule, the hero meta icons and the hub card hover. `CaseStudySection`'s `accent` prop now does something.
- [x] **Visual snapshots** (`scripts/visual-snapshots.js`; `npm run snapshots:baseline`, `npm run snapshots:compare`): 11 routes at 375 and 1440, with a pixel diff and a threshold.

| Exit criterion | Result |
| :--- | :--- |
| No arbitrary type classes outside `/mobile` | Met for sizes, weights and families (enforced by lint). Hand-picked tracking (20) and line height (5) remain; that part of the rule is off until the surfaces that use them are migrated. |
| At most 9 sizes per page | Met on Home (9; 8 at 375), an article (9), blog index (6), audio (6), hub (5), Prompt Lab (5). Not met on the Workflow case study (10); case studies move to the scale in Phase 4. |
| No text under 12 px on the site | Met: 0% on the eight routes measured. |
| Mono under 6% on Home | Met: 3.3% (was 16%). Uppercase fell from 9.1% to 3.4%. |
| All shell controls at least 44 px on compact | Met at 375 px: 36 of 36 on Home with the navigation sheet open. Not measured: the command menu and the mini-player. |
| Specimen approved in three scripts | Waiting for review. |

Left for later, on purpose:

- **Tailwind size restriction.** Removing `text-xs` … `text-9xl` would break the surfaces that have not migrated yet. It follows Phases 3 and 4.
- **Tracking and line-height enforcement**, for the same reason.
- **KPI tile container queries** (§4.1). The tiles are rebuilt in Phase 4.
- **Snapshots across three themes** (§9.4). Since 11 Dec 2026 the tool captures any world and language (`--worlds`, `--locales`; see below); no baseline has been saved yet.
- **The device scale** (§3.3 C) and the 478 hand-picked sizes inside `/mobile`: Phase 5.

Found along the way:

- The static export has no font preload links. This predates Phase 1 (the previous layout builds the same way), so first paint always shows fallback type before the web fonts arrive. Fixed in Phase 3: the cause was a Next.js path test that fails on Windows builds.
- The Arabic Workflow case study shows its hero title, subtitle and meta labels in English. This is content, not type: Phase 2.
- Prompt Lab is 60% mono, because prompts are set as code. Decided in Phase 3: the prompts stay mono, everything around them moved to the text face (56% after the pass, almost all of it prompt text).

Budgets (§9.4), measured after Phase 1:

| Measure | Was | Now | Target |
| :--- | :--- | :--- | :--- |
| Hand-picked sizes outside `/mobile` | about 175 | 1 (documented exception) | 0 |
| Distinct sizes, Home | 14 | 9 | ≤ 8 |
| Text under 12 px (site) | 2–15% | 0 | 0 |
| Mono share on Home | 16% | 3.3% | ≤ 5% |
| Shell controls under 44 px at 375 | 15 of 20 | 0 of 36 | 0 |
| Hand-picked sizes inside `/mobile` | about 475 | 478 | 0 (Phase 5) |

#### Phase 2 · Content layer

Everything published that is not interface text now lives in `src/content`. How to add to it is in [src/content/README.md](src/content/README.md).

- [x] **Schemas** (`src/content/schema.ts`): one definition each for a post, a project, an audio item and a prompt, and a `Localized` text type with English required. A content file with a missing or misspelt field does not compile.
- [x] **Blog**: `data.ts` (1,105 lines) is deleted. Each post is a directory holding `post.ts` and one Markdown body per language (5 posts, 12 bodies). A post has one ISO date, a reading time in minutes, an optional `featured` flag, an `audio` reference and `relatedProjects`. The index sorts by date and the featured post leads.
- [x] **Portfolio**: 11 project files. The hub, `⌘K` and the related links at the end of an article read them. The unused card fields (`gradient`, `status`, `tags`, `date`) are removed.
- [x] **Audio** (5 items) and **prompts** (5 blueprints) moved out of `src/data/audioLibrary.ts` and `PromptGallery.tsx`. The two hard-coded post-to-audio maps are replaced by the post's `audio` field.
- [x] **Metric `source`**: hub chips are split into figures and highlights. All 8 figures are marked `illustrative` until decision D2 is answered. The chip carries the source as `data-source`; nothing is shown to the visitor yet.
- [x] **Coverage per locale**: a post lists the languages it is written in (en 5, fi 4, ar 3) and a project lists the languages its case study is written in (en 11, fi 11, ar 5).
- [x] **`⌘K`** builds its prototype and case-study entries from content (18 hard-coded entries removed). It also lists essays now, which its placeholder already promised.
- [x] **Sitemap** generated from content: 64 URLs. It lists a page only in the languages the page is written in. The old one had 42 URLs, including two sections and four case studies that do not exist, and none of the real case studies.
- [x] **Interface text** for the hub and the blog moved from inline ternaries to the locale files: 50 keys added per language (112 → 162).
- [x] **Validation** (`scripts/validate-content.js`, `npm run lint:content`): runs in `prebuild`, `precommit` and CI.

| Exit criterion | Result |
| :--- | :--- |
| No narrative copy in `.tsx` for blog or hub | Met. No locale ternaries and no Finnish or Arabic strings remain in the blog components, the blog routes, the hub page, `PortfolioClient` or `PortfolioCard` (about 50 before). |
| `data.ts` deleted | Met. |
| Build fails on a missing required field | Met, and tested three ways: removing `cover` from a project fails the type-check; removing a Markdown body fails `lint:content`; a wrong letter case in an asset path fails `lint:content`. |

Checked after the migration: lint, type-check, locale parity, content validation and the static build all pass (114 pages). The visible text of the hub and of all 15 article pages was compared with the previous build. Article bodies and the hub are identical. The differences are the intended ones, listed below.

What a visitor can notice:

- The blog index is ordered by date. Before, it followed the order of the array.
- The two case-study cards at the end of an article show the project's own title and summary, in the visitor's language. Before, they were fixed English text.
- An essay that exists only in English shows its reading time in the visitor's language on Finnish and Arabic pages.
- The Arabic blog index has an Arabic page title and description.

Left for later, on purpose:

- **Case-study body copy** is still inline in the eleven `*Client.tsx` files. It moves when the studies move to the kit in Phase 4.
- **The visible label on illustrative figures.** The data is in place; the metric block that shows it is Phase 4.
- **`category` and related posts.** Not added to the schema until the Phase 3 article layout uses them.
- **Article bodies** still pass through the keyword parser in `BlogContent.tsx`. The authoring format is Phase 3.
- **Navigation and Footer** keep their own lists of case studies.
- **Audio library and Prompt Lab interface text** is still inline (33 ternaries), and their content is English only.
- **`src/data/homeCopy.ts` and `src/data/podcasts.ts`** are untouched. The second leaves with `PodcastPlayer` in Phase 3.
- **Metadata items in §8** (Arabic metadata on case studies, portal metadata, the healthcare social image).

Found along the way:

- The share buttons on articles asked for four translation keys that did not exist, so screen readers announced the key names. Added in all three languages.
- "30+ Blueprints" on the Prompt as UX card is now recorded as an illustrative figure. The lab still has five (§6.4).
- `seo/automation.ts` (615 lines) is not imported by anything.

A correction to the check above: the comparison with the previous build covered the hub and each article's header and table of contents, not the article text, because the text was rendered in the browser and was never in the built HTML. The 12 Markdown bodies were later compared directly with the strings they came from and are identical.

#### Phase 3 · Reading surfaces

- [x] **Article format** (`src/content/blog/markdown.ts`): a small, explicit subset of Markdown parsed into typed blocks. The keyword parser (`BlogContent.tsx`, 462 lines) is deleted: nothing is a heading because of a word in it. A body that steps outside the format fails `lint:content`.
- [x] **Article text is in the HTML.** It is rendered on the server by `ArticleBody` inside `Prose`. Before, the text appeared only after JavaScript ran, so it was missing from the static pages.
- [x] **Article layout** (§6.2): one `h1`; section headings left-aligned with a small numeral; the first paragraph set as the lead; newer and older links; two related essays; a table of contents that is a rail on wide screens and a closed panel below; time left to read; sharing after the text where there is no margin for the rail; Article structured data on all 15 article pages.
- [x] **Three essays restructured** to the format without rewriting a sentence: the repeated title line removed, quotes marked as quotes, and "Embracing the Era of AI" given real headings and lists. "Image by freepik", which sat in the Finnish text, is now the post's image credit.
- [x] **Blog index**: a short topic list with counts; search returns when there are more than 12 posts; each post shows the languages it is written in.
- [x] **One audio engine.** The audio page uses `StudioPlayer`, a full-size view of the same engine as the mini-player. `ui/AudioPlayer.tsx` (1,108 lines), `PodcastPlayer.tsx` (1,237 lines), `src/podcast`, `src/data/podcasts.ts` and the helpers only they used are deleted.
- [x] **Prompt Lab type pass**: prompt bodies in mono at interface size, wrapped at 72 characters; titles, summaries and model notes in the text face. The "30+ blueprints" claim now states the number in the lab.
- [x] **Home** takes its featured essay and narration from content instead of its own copy of them.
- [x] **Interface text** for the audio library, audio page and Prompt Lab moved to the locale files (162 → 197 keys per language).
- [x] **Reading surfaces on the type scale**: blog index, article, audio page and Prompt Lab use type roles throughout.
- [x] **Font preloads**: the display and text faces are preloaded on every page (two files, 100 kB). A build made on Windows had none, because of a path test in Next.js that only matches forward slashes; `scripts/inject-font-preloads.js` adds them after the build when they are missing.
- [x] **Audio transcoded.** The six recordings are AAC, mono, 64 kbps, in `public/audio/<slug>.m4a`: 78.6 MB → 19.8 MB, every duration unchanged. The `.wav` and `.mp3` originals are removed, along with an unused second copy of one of them. `lint:content` now rejects a recording that is not `.m4a` and fails above 25 MB in total. The command is in `src/content/README.md`.
- [x] **Lighthouse run** on Home and an article, three runs each, mobile and desktop. Results below.

| Exit criterion | Result |
| :--- | :--- |
| One `h1` per page | Met on all 67 content pages, and on `/design` and its sub-pages, which had two or three. Not met inside the device studio (two: the studio's and the app's), which is Phase 5. |
| Article measure 60–72 characters at every width | Met from 768 px up: median 67–68 characters per full line in English, with 76–88% of lines inside the range (was a median of 80). Finnish runs shorter, median 60–61, because of long words. Not met on a phone, where the screen allows about 41; §3.5 expects that. |
| One audio element in the DOM | Met. There is no `<audio>` element on any page, before or after playback starts; the single engine lives in memory and the mini-player takes over when the visitor leaves the audio page. |
| Lighthouse 95+ on Home and an article | Met for accessibility, best practices and SEO. Not met for performance: desktop is at or just under the line, mobile is far below it. See below. |

Measured after the phase, in the built pages at 375 and 1280 px: no console errors on the nine pages sampled; no text under 12 px; no layout shift on Home or an article (CLS 0); 8 sizes on Home and on an article at 375 px, 9 at 1280 px (budget 8).

Lighthouse 13, against the built export served locally with compression, median of three runs. Two rounds were run; where they differ, both are given. Single runs vary by about five points on this machine.

| Page | Performance, mobile | Performance, desktop | Accessibility | Best practices | SEO |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Home | 40–45 | 88–95 | 100 (was 95) | 100 | 100 |
| Article | 58–62 | 93–95 | 100 on mobile, 96 on desktop (was 89) | 100 | 100 |

Why mobile performance is low, from the reports:

- **First paint at 4.7 s.** Five stylesheets must arrive before anything is drawn, the largest being the site's own (44 kB compressed) and Font Awesome's (37 kB compressed, 192 kB raw, for about 317 icons in use).
- **Home blocks the main thread for 1.2–1.8 s** while it starts up. Home is one 700-line client component with animation throughout; an article blocks for 0.3 s.
- **The icon font is 561 kB**, the largest single download on every page.

What was done about it here: the portrait on Home went from 364 kB to 63 kB and the 36 px author avatar from 364 kB to 5 kB; Google Analytics and MaxiPulse now load once the page is idle; the accessibility failures Lighthouse found are fixed. These cut 300 kB from Home and raised accessibility to 100, but did not move the performance score, which is decided by first paint and main-thread time.

What would move it, in order of effect: subset Font Awesome to the icons in use (stylesheet and font together about 600 kB smaller); render Home's static sections on the server so less JavaScript runs at start; merge or inline the critical stylesheet. None of these is done.

Three measure tokens were wrong, and are corrected. Phase 1 set line lengths in `ch` on the assumption that one `ch` is one character. It is the width of "0", about 1.3 average letters in Inter, so `68ch` gave 80 characters. The tokens are now set from measurement: reading `52ch`, lead `42ch`, card `34ch`, Arabic reading `50ch`. This narrows paragraphs wherever those measures are used, including Home and the case studies.

Also fixed along the way:

- **Audio durations were wrong.** Five of six did not match their files: "Sharpened by the Machine" was listed at 12:15 and runs 5:12; "The Circle of Daily Rhythm" at 12:30 and runs 3:54. They are now the decoded lengths.
- **Home scrolled sideways on a phone** for a moment each time a testimonial slid in. The carousel is clipped.
- **Phone pages started 112 px down**, reserving room for a top bar that does not exist below 768 px. Reduced to 40 px on the six pages of this phase.
- **The `⌘K` hint showed on phones** on Home, where there is no keyboard.
- **Back-to-top sat on the phone navigation bar.** Moved above it.
- **Text inputs** are 44 px high on phones (were 40).
- **The share rail overlapped the text** between 1024 and 1280 px. It appears only when there is a margin for it.
- **The isolated build could build the wrong code.** It carried uncommitted work into its clone as a text patch, and when the patch could not apply (any binary change, such as removing audio) it built the last commit instead and still reported success. It now copies and removes files one by one, and stops if it cannot.
- **Accessibility failures found by Lighthouse**: an invalid ARIA role on the author name, footer headings that skipped levels, labels that did not contain their visible text, and three places where text was dimmed below the contrast minimum.

Left for later, on purpose:

- **`category` on posts.** The first tag still does that job.
- **Hub and case studies** keep the 112 px top space on phones until Phase 4.
- **Sizes per page**: 9 on Home and on articles at desktop widths, one over budget.
- **`blog.aria.*` keys** that only the deleted audio player used remain in the locale files.

For you to look at:

- **"Embracing the Era of AI".** I turned its labels into headings by reading their intent: "AI" and "Human" became sub-headings. The author should confirm that reading. One heading has a typo, "Robotics Ruls for Human", which I left.
- **Audio addresses changed.** The recordings moved from `/audio/blog/*.mp3` and `/podcasts/<lang>/*.wav` to `/audio/<slug>.m4a`. Any link to an old file from outside the site, such as a podcast directory, now fails. The originals are in git history if they are needed.
- **The language switcher's label.** Lighthouse still flags it on desktop: it reads "Language: English" to assistive technology while showing "EN". It is in the shell and was left.

Changed after your review (7 Dec):

- **The chapter divider is back** between article sections, at your request: two rules meeting at three dots, a numbered tile, the heading centred under it with an accent rule, and a link back to the top. This reverses the left-aligned headings above (§6.2). It is rebuilt as a server component: the heading is in the HTML and visible before any script runs (the old one faded in from invisible), the dots stop for reduced motion, the type is on the scale, and the link back to the top is translated and goes to the page's main landmark, which the article page now has (the old link pointed at an anchor that did not exist, and so did the skip link).
- **New names for the reading surfaces.** Writing is now **Articles** (Artikkelit, المقالات), Listening is **Podcast** (البودكاست), and "essay" is "article" throughout: Read article, Featured article, Related articles, Audio version, Back to all articles, and the page titles. Three locale keys are renamed with them (`readArticle`, `audioVersion`, `relatedArticles`). The routes stay `/blog` and `/audio`, so no address changes.
- **Menus are opaque.** The Portfolio menu and the phone menu sheet used the translucent floating surface, so the page showed through behind the links. They now use the solid surface of each theme (`.surface-menu`); the top bar keeps its glass.

Still open: page titles on the article and podcast pages repeat the site name ("… | Ali Al-Zuhairi | Ali Al-Zuhairi"); this predates the change.

#### Phase 4 · Portfolio (in progress)

The phase is sized L. This pass did what reaches every study at once, then took one flagship all the way through, as §9.3 asks for M4.

Reaches all eleven studies, through the components they share:

- [x] **Chapter rail** (`ChapterRail`, replacing `CaseStudyProgress`): a progress line at every width; from 1440 px a rail in the left margin listing every chapter with the active one in the project accent; below that a bar with the current chapter that opens the rest. It finds the chapters itself, so every study has it.
- [x] **Stable chapter addresses.** A chapter's id is its number or key, not its translated title, so a link to a chapter works in every language.
- [x] **Cover system** (`ProjectCover`): one drawn motif per project, in that project's accent, on a wash of the same colour (§5.3). It replaces the stock photographs on hub cards and in every hero. The photographs are still used for social sharing images.
- [x] **Hero without a photograph behind the title.** The title sits on a plain surface in the theme's own text colour, beside the cover, so its contrast no longer depends on an image (§4.5).
- [x] **Stage poster on compact.** Below 768 px the prototype stage shows a poster, the platform notes and one "Open prototype" action. Nothing is embedded, so the app is not loaded until asked for. From 768 px the prototype runs in place as before.
- [x] **Metric block** (`MetricBlock`, `SourceTag`): a figure, what it counts, and a visible "Illustrative" or "Estimate" tag unless it is measured.
- [x] **A figures note under every hero**: figures are illustrative unless marked as measured. It stays until decision D2 is answered.
- [x] **Interface text** of the hero and the stage moved to the locale files (197 → 219 keys per language).

Hub:

- [x] Figures on cards carry their source tag. On a phone a card shows its first chip only.
- [x] The tier filter and the search are in the address (`?tier=…&q=…`), so a filtered view can be shared.
- [x] Flagships are one to a row with the cover beside the text; the other two tiers are compact cards.
- [x] Prototype links show the platform's icon. They showed an "opens in new tab" icon and opened in place.
- [x] Type roles throughout; phone pages no longer start 112 px down (also fixed on all eleven studies).

First flagship, Workflow:

- [x] **Written as content.** `src/content/portfolio/workflow/en.ts` and `fi.ts`: a brief and six chapters of typed blocks, rendered by `CaseStudyArticle`. `WorkflowClient.tsx` (673 lines) is deleted. All 109 strings in each language were checked against the component they came from.
- [x] **The four "100%" bars and the generic Discover / Define / Develop / Deliver row are gone.** The delivery items remain as a plain list of what was delivered.
- [x] **Its four percentages are metric blocks marked illustrative.**
- [x] **The Arabic page says it is in English.** Workflow is not translated into Arabic; the page showed English copy under Arabic navigation without saying so.
- [x] `lint:content` checks studies: written in exactly the languages the project lists, the same chapters in each, prototypes that exist, persona photos that exist.

Other studies, where it was mechanical:

- [x] **Market Intelligence**: the four animated percentage bars are metric blocks marked illustrative.
- [x] **Inclusive Design System**: the four bare percentages, including "100%", are metric blocks marked illustrative.
- [x] **Intelligence by Design**: all three outcome figures are metric blocks marked illustrative; one was labelled before.

| Exit criterion | Result |
| :--- | :--- |
| No placeholder bars | Met. None remain in the eleven studies. |
| Every metric labelled | Met in part. Every study carries the figures note, and the discrete figures in four studies are tagged one by one. Figures written into running text and into the fact strips of the other studies are covered only by the note. |
| Each study visibly distinct at card and hero size while passing the same snapshots for body type | Distinct: met. Eleven motifs and eleven accents, checked in the dark and light themes. Same body type: not met. Titles and chapter headings share one scale across all eleven (45.6 and 30.8 px at 1280), but body text is 14, 16 or 18 px depending on the study. Only Workflow is on the kit's prose. |

Checked in the built pages: one `h1`, a cover, the figures note and working chapters on all eleven studies; no console errors; no sideways overflow at 375 px; the hub filter restores from the address; no prototype is embedded at 375 px.

Not done:

- **Ten studies still run on their own components.** Moving each one to content is the bulk of the phase. Market Intelligence and Career Coach come next, as the other two flagships.
- **Decision record.** Not built, because there is nothing to put in it: the studies state requirements and outcomes, not the options that were weighed. It needs three to five real decisions per flagship from the author.
- **Trade-off matrix, before/after, architecture explorer, next-case link** (§4.3).
- **Flagship card previews.** The cards are wider but show the cover, not a live or recorded preview.
- **The hub's cover photographs** are no longer shown anywhere on the site except as sharing images. They are still in `public/`.
- **Visual snapshots**: no baseline has been saved, so "the same snapshots" cannot be asserted by tooling yet.

For you to look at:

- **The covers.** Decision D6 recommended generated covers and was never confirmed. They are now live on the hub and in every hero. If you prefer photographs, the change is contained in `ProjectCover`, `PortfolioCard` and `CaseStudyHero`.
- **Workflow's chapter order.** The study's own section titles are kept, reordered to brief, people, research, prototypes, requirements, delivery. The platform notes under the prototypes are English in the Finnish version, as they were.
- **"In Progress"** is still the timeline on Market Intelligence, and user testing is "In progress" on Career Coach, on pages listed as published (§6.6).

#### Phase 5 · Mobile apps (in progress)

The phase is sized L. This pass built what every app will stand on, then moved one app onto it completely, as §9.3 asks for M4 and §6.7 orders: Workflow first.

The device kit (`src/app/mobile/kit`), which reaches every app that adopts it:

- [x] **Six platform primitives**, one interface each with an iOS and an Android build behind it: header, tab bar, sheet, list, segmented control and chip. A button, a text field and a search field sit beside them, because the sheets could not be written without them. The list stops there (§9.5).
- [x] **Device type scales** (§3.3 C). Twelve roles (`dt-display` … `dt-micro`), each mapped to a named platform style: Body is 17/22 on iOS and 16/24 on Android, the smallest step is 11 on both. iOS uses the system face on Apple hardware and falls back to Inter; Android uses Roboto Flex, loaded only by the Android route.
- [x] **Light and dark only** inside a frame (decision D5 acted on). Neutral palettes per platform and scheme; the app supplies one accent per platform and scheme. All 196 text-on-surface pairs across the four palettes, including tinted badges, are at 4.5:1 or better.
- [x] **State in the address** (`?tab=…&view=…&theme=…`). A link opens on that view, switching platform keeps it, and two devices side by side follow each other in both directions without reloading.
- [x] **Safe areas** from one pair of variables, set by where the app is shown: the studio's drawn hardware, a case-study stage, or a real phone (the device's own insets). Lengths inside an app measure the screen, not the browser window.
- [x] **Accessibility**: the tab bar is a tab list (one Tab stop, arrows, Home and End, current tab announced); sheets are modal dialogs (focus moves in, Tab stays in, Escape closes, focus returns, the app behind is inert); every icon button is labelled; a reduced-motion setting is honoured in script and in CSS.
- [x] **Non-blocking tour.** The app is usable from the first frame. A first-time visitor gets a small prompt above the tab bar; taking or dismissing it is remembered in `localStorage`. The tour is a sheet, reopened from the studio or from the app's Profile. There is no prompt inside a case-study stage.
- [x] **Lint**: `design-system/no-arbitrary-type` is an error again in the kit and in Workflow.

The studio (`AluxDeviceStudio`):

- [x] A **light / dark control** for the app in the frame. The studio chrome keeps the site's theme.
- [x] The **platform switch keeps the visitor's place**.
- [x] **Case Study and Web Portal links use the visitor's language** instead of `/en`.
- [x] **On a phone**: a floating pill with the way back and the other platform, which is compare mode's equivalent there (§7). Before, a phone visitor had no way out of a prototype.
- [x] Studio chrome type is on the interface scale.

Workflow, now **Lanes**:

- [x] **Its own identity** (§5.4): a product name, a mark (three offset lanes, the project's motif), a cobalt palette for each platform and scheme, and a fictional signed-in user. Ali's name and portrait no longer appear in it.
- [x] **All five screens written once** against the kit: Home (four layouts), Spaces, Copilot, Alerts, Profile, and the four quick-action sheets. About 1,480 lines became about 1,410, with no theme branching and no platform branching for style.
- [x] **Search in Spaces filters the list.** It was a picture of a search field.
- [x] **Copilot** announces a reply once, when complete, and stops typing when the visitor leaves the tab (the timer used to keep running).
- [x] Appearance is a segmented control in Profile; the theme-picker modal and the "Colorful" theme are gone.

| Exit criterion | Result |
| :--- | :--- |
| No text under 11 in a frame | Met in Workflow: 11 is the smallest size on all 16 views (8 screens and layouts × 2 schemes) on each platform. Not met in the other two apps: 34 hand-picked sizes under 11 remain there (61 before). |
| iOS and Android differ in header, tab bar, sheet and controls | Met in Workflow. Header: large title that collapses to an inline one, against a 64dp top app bar. Tab bar: floating glass capsule against a full-width bar with a pill. Sheet: grabber, centred title and close button, against a drag handle and start-aligned title. Controls: sliding thumb against outlined segments with a check; capsule against outlined chip; filled row against outlined field. |
| OS switch preserves state | Met in Workflow: tab, Home layout and light or dark. |
| Keyboard-operable end to end | Verified in part. Tested in the browser: arrow keys on the tab list, focus into a sheet, Tab kept inside it, Escape, focus back to the opener. Every control is a real button or input and none is unlabelled (checked on all 16 views per platform). Not done: a pass through every screen by hand with a keyboard and a screen reader. |
| Fewer than 30 theme ternaries | Not met: 385 remain in `/mobile`, down from 589. Workflow and the kit have none; Career Coach has 166, Market Intelligence 72, and the shared theme files those two still use 147. Counted as conditions on `isLight`, `isColorful`, `themeMode` and `selectedTheme`; §9.4's 636 was counted more broadly. |

Checked in the built pages, on both platforms in light and dark: one `h1` on every view; no console errors; no control under 44 px to touch, except Android's segmented buttons at their specified 40; the app in the studio frame, side by side in compare mode, full-screen at 375 px, and embedded in the Workflow case study's stage. Lint, type-check, content validation and the static build pass.

Budgets (§9.4), measured after this pass:

| Measure | Was | Now | Target |
| :--- | :--- | :--- | :--- |
| Hand-picked sizes inside `/mobile` | 478 | 312 (0 in Workflow) | 0 |
| Text under 11 in device frames | 61 classes | 34 (0 in Workflow) | 0 |
| Theme ternaries in `/mobile` | 589 | 385 (0 in Workflow) | < 30 |

Not done:

- **Market Intelligence and Career Coach.** Both still use the old theme object, three themes, the blocking intro (remembered per session) and Ali's name and portrait. Market Intelligence is next (§6.7). `src/app/mobile/shared` goes when both have moved.
- **Platform icons.** Both platforms still draw Font Awesome glyphs. §4.4 asks for SF-style glyphs on iOS and Material Symbols on Android, loaded only on those routes.
- **An entry on `/design`** for the kit (§4.3's definition of done). The `/design` split is Phase 6.
- **Gestures**: sheets do not drag to dismiss.
- **A real phone.** The full-screen presentation was checked at an emulated 375 × 812, not on a device, so the safe-area insets were zero.
- **Studio chrome** is English only (decision D7 is open).
- **In compare mode** the second device uses the stage's safe areas inside the studio's hardware, so its header sits 8 px higher than the first device's.
- **Visual snapshots**: none of the app.
- The last three spacing changes (the phone pill's clearance, its label kept on one line, the chip's touch area) were made after the final browser check.

For you to look at:

- **The name "Lanes"**, the mark and the user "Noor Hale". §5.4 calls for a product name and fictional users; these are proposals. They are in `src/app/mobile/workflow/app.tsx`.
- **Home's four layouts** (Bento, Feed, Focus, Pulse) are kept. A real app would ship one; they stay as a design exploration unless you would rather cut them.
- **Decisions D4 and D5** are now acted on as recommended: Roboto Flex on Android, light and dark only inside the frame.
- **`scripts/serve-export.js`** and an `alux-export` preview entry are new. They serve the isolated build for checking when a dev server already holds this folder.

Found along the way:

- The site's heading colour reached into the frames. In a light app on the dark site, every heading was near-white on white. The kit now sets it.
- "Live" rooms in the Join sheet used an icon name with no glyph, so the tile was empty.

#### Phase 5 · second pass (7 Dec 2026)

The other two apps moved onto the kit, and the kit grew where the brief for this pass asked for designed states and accessibility preferences. §9.5 fixed the primitive list at six; four additions were made knowingly and are listed first.

Added to the kit (every app inherits them):

- [x] **Text size.** Three steps (1, 1.12, 1.24) multiplying the platform scale, starting from the browser's own text size, kept in the address (`?text=`). Bars keep their size; content grows.
- [x] **States.** `DeviceEmpty`, `DeviceSkeleton` with `useStagedLoad`, a toast (`useDevice().toast`, a glass banner on iOS and a snackbar on Android, with an optional Undo), and `error` / `hint` on `PlatformField`.
- [x] **`PlatformSwitch`** and a shared `DeviceDisplaySettings` block (appearance and text size), so the three profiles cannot drift.
- [x] **Sheets drag to dismiss**, by the top edge; the body keeps its own scrolling.
- [x] Press feedback on anything drawn as a surface, a staggered entrance (`d-rise`), and fallbacks for `prefers-contrast: more` and `prefers-reduced-transparency`.
- [x] Fixed: search and text fields took a tap on one line of text only; focus was lost when a form inside a sheet was replaced; a sheet returned focus to itself rather than to its opener; narrow text buttons were 36 wide to touch.

Market Intelligence, now **Meridian**: its own name, mark (a price line ending on a point), amber palette and fictional user. One 1,100-line file became fourteen. Charts are read point by point by touch, mouse or keyboard. Search, filters and the sector heatmap filter the list. Price alerts have a validated form and can be undone. Copilot shows a confidence figure and its sources, can be stopped, and keeps the conversation across tabs. Quotations attributed to real people and firms were replaced with generic source names.

Career Coach, now **Stride**: its own name, mark (a match ring), coral palette and fictional user. Match scores are computed from the CV and availability (`scoring.ts`) and explained by factor, so editing the CV changes them. Search works, the apply form validates, and applications, saves and alerts can be undone. Three applications that could not be opened are now real jobs.

Lanes: notifications can be cleared and the tab's badge follows; the room code is validated; search has loading and empty states.

Studio: the bar wraps and its labels shorten instead of overflowing between 768 and 1280; the drawn phone scales down to fit the window's height, so the tab bar is no longer below the fold on a laptop; in compare mode the second device takes the same safe areas as the first. `src/app/mobile/shared` is deleted.

| Exit criterion | Result |
| :--- | :--- |
| No text under 11 in a frame | Met in all three apps, at the default and the largest text size. |
| iOS and Android differ in header, tab bar, sheet and controls | Met in all three; the switch and the toast differ too. |
| OS switch preserves state | Met: tab, view, open sheet, scheme and text size. |
| Keyboard-operable end to end | Met in a browser: tab list, sheets (focus in, kept in, Escape, back to the opener), segmented controls, switches, chart scrubbing. Not done: a screen reader. |
| Fewer than 30 theme ternaries | Met: 0 in `/mobile` (was 385). Hand-picked sizes: 0 (was 312). |

Tested in headless Chrome against the dev server: an audit of every tab on both platforms in light and dark (one `h1`, no text under 11, targets of 44 or more, labelled controls, 4.5:1 text contrast, no console errors); scripted flows (Meridian 30 checks, Lanes 12, Stride 97, each on both platforms); the largest text size; reduced motion; the embedded and full-screen presentations; the studio at 768, 1024, 1280 and 1440 wide.

Not done: a real phone; a screen reader; RTL inside the apps; platform icons (§4.4); a multi-line field in the kit (Stride has a local one); visual snapshots of the apps. On Android a snackbar can sit over the lower part of an open sheet.

For you to look at: the names **Meridian** and **Stride**, their marks and users (`app.tsx` in each app); Stride's computed match scores, which differ from the old stored ones.

#### Phase 6 · Workflow portal (7 Dec 2026)

The portal is Lanes for the web: the same name, mark, user and workspaces as the mobile app. The 831-line file became 22 under `src/components/portfolio/workflow-portal`, none over 400 lines.

- [x] **Usable at 375**: a bottom bar, tables as cards with a sort field, search at every width, Copilot as a full-height sheet. An icon rail from 640, the full rail and tables from 1024, Copilot docked from 1440 and closed by default below that.
- [x] **Back and Forward work**: tab, open row and search query are in the address.
- [x] **Table features**: sort, filter with counts, selection with a bulk action, a detail drawer.
- [x] **No inert controls**; loading, empty, error and success states; reduced motion honoured; `/ar` mirrors.
- [x] Set in the Interface scale, on the workflow project accent.

Tested in headless Chrome: six tabs at 320, 375, 768, 1280 and 1440 in three themes, `/fi` and `/ar`; flows 62 of 62, keyboard 25 of 25, text contrast 5.0:1 or better.

Not done: sort, filter and Copilot's open state are not in the address; a screen reader; Firefox and Safari. Several shared design-system components need attention that the portal works around locally (Button's focus ring, Toggle's 24px target and RTL travel, Badge contrast on its tint in the light theme, Select's 40px height and label-derived id).

#### Typography across worlds · Phase 0 (11 Dec 2026)

[TYPOGRAPHY_PLAN.md](TYPOGRAPHY_PLAN.md) plans type for all five worlds, design first and accessibility a close second. Its Phase 0 measures before anything changes. Built, not committed; no CSS, token or font has changed.

- [x] **Specimen** at `/design/typography`, now fifteen files in `src/app/design/typography`, none over 400 lines: every role in all five worlds and seven languages, one world in detail or all nine world and appearance pairs side by side, with the state in the address. It measures what it shows: contrast against the surfaces under the text, the face and weights in use, letter coverage per language, line clearance for accented capitals, letter-pair gaps measured on the ink, characters per line, and the site's own headings, kickers and longest words at phone width.
- [x] **Snapshots** take `--worlds` and `--locales` (the nine world and appearance pairs, the seven languages). The world is set the way a returning visitor's is.
- [x] **Fresh-build checks**: metric-matched fallback faces exist for all nine world faces; font preloads are present; what each world downloads before it opens is measured (Multiverse 60.6 KB, Hextech 36.0 KB, Trisolaris 31.6 KB in a Latin language).

All ten open checks in the plan are settled (its Appendix A). Found along the way, in the plan's §11: the Finnish Home hero title runs out of the phone column in every world; scoped previews, the World Explorer's included, inherit the page's world (with the site in Multiverse, Original previews get Bangers headings); Roboto Flex, 85 KB, is preloaded on every page of a Windows build; Multiverse and Hextech size button labels from the text around them, so Hextech's fall to 11.2px in interface text. Two new decisions, D12 and D13, are open in the plan.

Not done: no snapshot baseline saved; Firefox and Safari not checked.

### 9.1 Dependencies

```mermaid
flowchart LR
    P0["Phase 0\nStabilise"] --> P1["Phase 1\nType and foundations"]
    P0 --> P2["Phase 2\nContent layer"]
    P1 --> P3["Phase 3\nReading surfaces"]
    P2 --> P3
    P1 --> P4["Phase 4\nPortfolio and case studies"]
    P2 --> P4
    P1 --> P5["Phase 5\nMobile apps"]
    P1 --> P6["Phase 6\nDesktop apps"]
    P4 --> P6
    P3 --> P7["Phase 7\nLocalisation and launch"]
    P4 --> P7
    P5 --> P7
    P6 --> P7
```

Phases 1 and 2 run in parallel. So do 4 and 5: they touch different directories.

### 9.2 Phases

Size is relative effort: S is days, M is one to two weeks, L is three or more, for one person working with an AI pair.

✅ done · 🟡 built, awaiting review or commit · 🔷 in progress. See §9.0 for what is open in each.

| Phase | Size | Scope | Exit criteria |
| :--- | :--- | :--- | :--- |
| **0 · Stabilise** ✅ | S | Hydration fixes. Delete dead code. Redirect `/collaboration`. Copilot closed on compact. Single mount in the studio. Fix contradictory figures. Untrack logs. CI. | Zero console errors on any route. Repository has no unused components. CI green on `main`. |
| **1 · Type and foundations** 🟡 | M | Type tokens, utilities, `Text`/`Heading`/`Prose`. Font loading and variable rename. Lint rule and Tailwind restriction. Specimen page. Migrate about 190 arbitrary sizes outside `/mobile`. Breakpoint tiers and container queries on card and stage. Touch-target pass on the shell. Icon consolidation. Project token mechanism. Visual snapshots. | No arbitrary type classes outside `/mobile`. At most 9 sizes per page. No text under 12 px on the site. Mono under 6% on Home. All shell controls at least 44 px on compact. Specimen approved in three scripts. |
| **2 · Content layer** ✅ | M | Schemas and migration for blog, portfolio, audio and prompts. Hub, `⌘K` and sitemap read from it. Metric `source` field. Coverage flags per locale. | No narrative copy in `.tsx` for blog or hub. `data.ts` deleted. Build fails on a missing required field. |
| **3 · Reading surfaces** 🟡 | M | Blog authoring format and components. Article layout per §6.2. Single audio engine and transcoded files. Prompt Lab type pass. Home adoption. | One `h1` per page. Article measure 60–72 characters at every width. One audio element in the DOM. Lighthouse 95+ on Home and an article. |
| **4 · Portfolio** 🔷 | L | Hub from content. Chapter rail, decision record, metric block, cover system. Eleven studies moved to the kit with project identities, flagships first. Stage poster on compact. | No placeholder bars. Every metric labelled. Each study visibly distinct at card and hero size while passing the same snapshots for body type. |
| **5 · Mobile apps** 🔷 | L | Platform primitives. Device type scales. App identities. URL state. Safe areas. Accessibility. Non-blocking intro. Workflow, then Market Intelligence, then Career Coach. | No text under 11 in a frame. iOS and Android differ in header, tab bar, sheet and controls. OS switch preserves state. Keyboard-operable end to end. Fewer than 30 theme ternaries. |
| **6 · Desktop apps** | M–L | Portal responsiveness and history, then table features. Healthcare workbench and deck. PromptForge and Axiom made real. `/design` split. | Portal usable at 375 px. Back and Forward work. No inert controls. No file over 400 lines. |
| **7 · Localisation and launch** | M | Arabic and Finnish review by a fluent reader, starting with headings. RTL pass. Media and bundle audit. Screen-reader sweep. Remove the machine-translation badge where copy has been reviewed. | Budgets in §9.4 met in all three locales. |

### 9.3 Milestones

| Milestone | After | What can be shown |
| :--- | :--- | :--- |
| **M1 · Clean base** | Phase 0 | A site with no errors and half the legacy code gone |
| **M2 · The type system** | Phase 1 | The specimen page; Home and shell visibly calmer; a build that rejects off-scale type |
| **M3 · The reading experience** | Phases 2–3 | Blog and audio as a finished editorial product |
| **M4 · The flagship** | Workflow through Phases 4, 5 and 6 | One project complete end to end: study, iOS, Android, portal. The template for the other ten |
| **M5 · The portfolio** | Phases 4–6 complete | All eleven studies and all apps |
| **M6 · Launch** | Phase 7 | Three languages, budgets met |

M4 is worth protecting. Taking one project all the way through before spreading across eleven exposes every weakness in the kit while it is still cheap to change.

### 9.4 Budgets

| Measure | Now | Target |
| :--- | :--- | :--- |
| Arbitrary type classes | about 650 | 0 |
| Distinct sizes per page | 9–14 | ≤ 8 editorial, ≤ 6 interface |
| Text under 12 px (site) | 2–15% | 0 |
| Text under 11 in device frames | present | 0 |
| Mono share on Home | 16% | ≤ 5% |
| Characters per line, prose | 72–105 | 60–72 |
| Rendered weights in use | 6 | 4 |
| Theme ternaries | 636 | < 30 |
| Interactive elements under 44 px on compact | 60–100% | 0 |
| Console errors per page | ≥ 1 | 0 |
| Audio and podcast payload | 88 MB | < 25 MB |
| Largest component file | 3,501 lines | ≤ 400 |
| Automated tests | 0 | Smoke on every route; snapshots on 7 pages × 2 widths × 3 themes |

### 9.5 Risks

| Risk | Mitigation |
| :--- | :--- |
| The type migration changes the look of pages that currently seem finished | Do it behind snapshots, one surface at a time, starting with Home, where the gain is most obvious |
| Platform fidelity in Phase 5 grows without limit | Fix the primitive list at six; anything beyond it waits |
| Content migration stalls on translation | Schema allows a locale to be absent; the UI states coverage rather than faking it |
| Eleven project identities drift into eleven designs | Level 2 limits what a project may change; snapshots hold body type constant |
| Scope returns to breadth before depth | M4 gate: no second flagship until the first is complete |

---

## 10. Decisions needed

| # | Decision | Recommendation |
| :--- | :--- | :--- |
| **D1** | Add a reading serif for long-form prose? | Not yet. Ship `--font-reading` as an alias and trial a serif on one article after Phase 3. |
| **D2** | Which case-study figures are measured, estimated or illustrative? | Only Ali can answer. Until then, treat all as illustrative and label them. |
| **D3** | Eleven case studies or twelve? | Eleven. Redirect `/collaboration` to `/workflow` and correct the count in the masterplan. |
| **D4** | Android prototype typeface | Roboto Flex now; revisit Google Sans Flex once its licence and availability are confirmed. |
| **D5** | Do prototype apps keep the Cosmic theme? | No. Light and dark only inside the frame; Cosmic stays on the studio chrome. |
| **D6** | Stock photography or generated covers for projects? | Generated cover system (§5.3). |
| **D7** | The masterplan's open questions on default theme and Arabic scope for prototype data | Still open. Recommendation: keep Cosmic as default; keep prototype data in English with localised studio chrome. |
