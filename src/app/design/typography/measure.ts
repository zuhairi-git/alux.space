/**
 * Measurement helpers for the typography specimen.
 *
 * Everything here reads what the browser computed or drew, so the specimen
 * reports the values in effect rather than the ones written in a stylesheet:
 * colours come from getComputedStyle, faces from document.fonts, and glyph
 * extents from a canvas drawing the same font. Call these from effects only;
 * they need a document.
 */

export * from '@/utils/color-contrast';
export * from './measure-faces';
export * from './measure-text';
