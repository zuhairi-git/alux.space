/**
 * The link of an index row, stretched over the whole row, which has to be
 * `relative`. The focus ring is drawn around the row as well. Controls that
 * share the row go above it: `relative z-20`.
 */
export const ROW_LINK =
  'outline-none! after:absolute after:inset-0 after:z-10 after:-outline-offset-3 after:outline-[var(--focus-ring)] focus-visible:after:outline-3';
