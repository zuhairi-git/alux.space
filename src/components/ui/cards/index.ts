/**
 * Cards — unified barrel export
 *
 * All card components and their prop types are available from this single
 * entry point.  Import by category:
 *
 *   import { Card, SurfaceCard, CardContent }          from '@/components/ui/cards';
 */

// ── CATEGORY: Surface (structural shells) ─────────────────────────────────
// Card         → DS base shell: elevation="flat|raised|floating"
// SurfaceCard  → a Card with the standard space inside
// CardContent  → title, date and place, then the text
export { default as Card }        from './Card';
export { default as SurfaceCard } from './SurfaceCard';
export { default as CardContent } from './CardContent';
export type { CardElevation } from './Card';
