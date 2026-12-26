/**
 * Design System Tokens for JS and TS: the motion values Framer Motion needs as
 * numbers. Everything else (colour, type, space, rules) is a CSS custom
 * property in tokens.css, which is the only place a value is written down.
 */

/** Seconds, for `transition.duration`. fast, normal and slow are --duration-* of tokens.css. */
export const durationSeconds = {
  instant: 0.1,
  fast: 0.15,
  brisk: 0.2,
  normal: 0.3,
  slow: 0.5,
} as const;

/** The curves of tokens.css (--ease-*), as Framer Motion takes them. */
export const easing = {
  out: [0.22, 1, 0.36, 1],
  standard: [0.4, 0, 0.2, 1],
  gentle: [0.16, 1, 0.3, 1],
} as const;

/** `transition` objects for the patterns the site uses. */
export const transition = {
  /** Something that arrives, or a row that finds a new place. */
  enter: { duration: durationSeconds.slow, ease: easing.out },
  /** Something small that opens or closes. */
  snap: { duration: durationSeconds.normal, ease: easing.standard },
  /** An answer to a pointer. */
  micro: { duration: durationSeconds.brisk },
} as const;
