/**
 * A primary button in the project colour. It sets the button's own variables
 * instead of its background, so a world that draws its own button keeps it.
 */
export const PROJECT_BUTTON = [
  '[--btn-primary-gradient:var(--project-accent)]',
  '[--btn-primary-gradient-hover:color-mix(in_srgb,var(--project-accent)_85%,var(--foreground))]',
  '[--text-on-primary:var(--project-accent-contrast)]',
].join(' ');

/** State colours a step closer to the text colour, so small text stays above 4.5:1 on tinted panels. */
export const STATE_TEXT = {
  passed: 'text-[color-mix(in_srgb,var(--color-success)_75%,var(--foreground))]',
  open: 'text-[color-mix(in_srgb,var(--color-error)_80%,var(--foreground))]',
} as const;
