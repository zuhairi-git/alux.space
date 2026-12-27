/**
 * Scoped rules for the Lanes portal that Tailwind utilities cannot express, or
 * that must win over classes set inside shared design-system components.
 * Everything is scoped under `.lanes-portal`; nothing here leaks to the site.
 *
 * 1. Identity. The portal is the product (REDESIGN_STRATEGY.md §5.1, level 3),
 *    so inside its shell the house accent is replaced by the project accent
 *    from `data-project="workflow"`. Only existing tokens are re-pointed; no
 *    new palette. `.lanes-site-chrome` hands the house values back to site
 *    controls shown inside the app (the theme switch).
 * 2. Focus. One visible focus ring for every control, at full strength.
 * 3. Boundaries. Field outlines at 3:1 or better; readable placeholders.
 * 4. Right-to-left. The layout mirrors with the page direction. The content
 *    is English, so each run of text keeps its own left-to-right order while
 *    staying aligned to the reading edge of the layout.
 * 5. Short viewports (200%–400% zoom): the header and navigation stop being
 *    pinned so they never crowd out the content.
 */
export const PORTAL_CSS = `
.lanes-portal {
  --lanes-site-primary: var(--primary);
  --lanes-site-btn-primary-bg: var(--btn-primary-bg);
}
.lanes-scope {
  --primary: var(--project-accent);
  --btn-primary-bg: var(--project-accent);
  --btn-primary-gradient: var(--project-accent);
  --btn-primary-gradient-hover: color-mix(in oklab, var(--project-accent) 86%, var(--foreground));
  --text-on-primary: var(--project-accent-contrast);
  --gradient-mid: var(--project-accent);
  --border-strong: color-mix(in srgb, var(--foreground) 20%, transparent);
  --mark: color-mix(in srgb, var(--project-accent) 16%, var(--background));
  --lanes-tint: color-mix(in srgb, var(--project-accent) 12%, transparent);
  --lanes-control-border: color-mix(in srgb, var(--foreground) 50%, transparent);
  --lanes-track: color-mix(in srgb, var(--foreground) 14%, transparent);
  --lanes-hover: color-mix(in srgb, var(--foreground) 5%, transparent);
  --lanes-scrim: color-mix(in srgb, black 55%, transparent);
}
.lanes-site-chrome {
  --primary: var(--lanes-site-primary);
  --btn-primary-bg: var(--lanes-site-btn-primary-bg);
}

.lanes-portal :is(a, button, input, [tabindex], [role="option"]):focus-visible {
  outline: 2px solid var(--project-accent);
  outline-offset: 2px;
  --tw-ring-shadow: 0 0 transparent;
  --tw-ring-offset-shadow: 0 0 transparent;
}
.lanes-portal input:focus {
  --tw-ring-shadow: 0 0 transparent;
  --tw-ring-offset-shadow: 0 0 transparent;
}
.lanes-portal :is(main, h1, h2, [role="dialog"]):focus-visible {
  outline: none;
}

.lanes-portal input:not([aria-invalid="true"]):not(:focus),
.lanes-portal [role="combobox"]:not([aria-invalid="true"]):not([aria-expanded="true"]) {
  border-color: var(--lanes-control-border);
}
.lanes-portal input { text-overflow: ellipsis; }
.lanes-portal input::placeholder {
  color: var(--muted-foreground);
  opacity: 1;
}
.lanes-portal input[type="search"]::-webkit-search-cancel-button {
  cursor: var(--cursor-point);
}

@media (max-width: 639.98px), (pointer: coarse) {
  .lanes-portal [role="combobox"] { min-height: 2.75rem; }
  .lanes-portal [role="option"] { min-height: 2.75rem; display: flex; align-items: center; }
}

[dir="rtl"] .lanes-portal { text-align: right; }
[dir="rtl"] .lanes-portal * { unicode-bidi: plaintext; }
[dir="rtl"] .lanes-portal input { direction: ltr; text-align: right; }
[dir="rtl"] .lanes-portal input.ps-10 { padding-left: 0.875rem; padding-right: 2.5rem; }
[dir="rtl"] .lanes-portal .lanes-num { text-align: left; }
.lanes-portal .lanes-num { text-align: right; }

@media (max-height: 480px) {
  .lanes-portal .lanes-header { position: static; }
  .lanes-portal .lanes-nav { position: static; height: auto; max-height: none; }
  .lanes-portal .lanes-main { padding-bottom: 1.5rem; }
  .lanes-portal .lanes-dock { position: static; height: 28rem; }
}
`;
