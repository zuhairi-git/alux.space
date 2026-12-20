# Figma export — alux.space design system

A local Figma plugin that puts the alux.space design system into a Figma file:
variables for all three themes, text and shadow styles, and the core UI
components, all generated from the code.

## What it creates

| Figma | From |
|---|---|
| **Alux / Color**: 221 colour variables with **Light**, **Dark** and **Colorful** modes (Daylight Paper, Obsidian Emerald, Cosmic Aurora). Raw palettes, primary scale, surfaces, text, card, button, badge and status roles; aliases are kept where `tokens.css` uses `var()` | `src/design-system/tokens.css`: every `:root` block, then `.theme-light`, `.theme-dark`, `.theme-colorful` |
| On a Figma plan with one mode per collection (Starter): **Alux / Color** holds Light, **Alux / Color Dark** and **Alux / Color Colorful** hold the other themes under the same names | same |
| **Alux / Dimension**: space, radius, icon and button sizing | `--space-*`, `--radius-*`, `--icon-*`, `--btn-*` |
| Text styles **Alux/Display … UI Metric** (Plus Jakarta Sans for headings, Inter for text, JetBrains Mono for kicker and data) | the `--type-*` roles |
| Effect styles **Alux/Shadow/…** | `--shadow-*`, `--surface-shadow-*` |
| Page **alux.space**: foundations, component sets, and Obsidian Emerald and Cosmic Aurora previews | `src/components/ui/*.tsx` |

Component sets: Button, IconButton, Badge, Input, Select (plus the open
menu), Toggle, Tab, Alert, Avatar, Progress, Tooltip, Divider, Card and
Modal. Each carries text, boolean and instance-swap properties.

Approximations:
- Fluid (`clamp()`) sizes use their desktop maximum, and buttons and inputs use their desktop heights. On touch, buttons are 44px.
- Icons are placeholder strokes; the site uses Font Awesome 7 Duotone.
- Backdrop blur is not reproduced. Gradients use the Light theme's colours where Figma cannot bind gradient stops to variables.
- The Colorful theme's gradient primary button shows as solid `btn/primary-bg`.
- Missing fonts fall back to Inter.

## Run it

1. Open the target file in **Figma desktop**.
2. **Plugins → Development → Import plugin from manifest…** and pick
   `tools/figma/plugin/manifest.json` (once per machine).
3. Click **alux.space Design System** in the plugin list, or use
   Plugins → Development → alux.space Design System.

## Update after a token or component change

```powershell
node tools/figma/build.mjs
```

Then run the plugin again. Variables and styles are updated in place. The
generated frame on the **alux.space** page is replaced, so instances of the
previous run's components elsewhere in the file lose their main component.

Sources: `plugin-core.js` (variables, styles, helpers) and `plugin-src.js`
(components, page). `plugin/code.js` is generated; never edit it by hand.
