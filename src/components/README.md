# Components

Shared pieces live in `src/components/ui` and are listed, with their props and
tokens, in `src/design-system/components.ts` and on `/design`. Look there before
writing a new one.

## The default look

Paper, ink, thin rules and a yellow highlighter. The rules that a component has
to keep:

- **Colour comes from tokens.** `--background`, `--foreground`,
  `--muted-foreground`, `--fill`, and `--mark` with `--mark-ink`. Nothing else.
- **The highlighter means something**: who, the outcome, the open row, the
  decision, the current item. Use `<Mark>`, `marked('… ==phrase== …')`,
  `.mark-sweep` for hover and current states, `.mark-fill` for a filled row.
- **Rules, not boxes.** `rule-t`, `rule-t-strong`, `ruled-list`. `Card` and the
  `surface-panel` class draw a ruled block, without padding at the sides.
- **Type by role**: `type-title`, `type-statement`, `type-display`, `type-h1` to
  `type-micro`, `type-ui-*`. Two weights, 400 and 600; never under 14px.
- **Logical properties only** (`ms-`, `pe-`, `text-start`), so Arabic and Persian
  mirror by themselves.

## Other worlds and app prototypes

The other worlds build on `src/design-system/worlds/base.css`, and so do the app
prototypes: put `data-prototype` on the root of a screen that is a picture of
another product, and it keeps its own corners, elevation and accent.
