/**
 * How round the corners of the site are, from 0 (boxy) to 100 (rounded): the visitor's own
 * choice in the World Explorer, the same in every world. It is published as --corners (0 to 1)
 * on <html>, and the radius tokens grow with it (src/design-system/tokens.css, corners.css).
 */
export const CORNERS_STORAGE_KEY = 'alux.corners';

/** Runs in <head>, so no corner changes after the first paint. */
export const cornersScript = `(function(){try{var c=Number(localStorage.getItem(${JSON.stringify(CORNERS_STORAGE_KEY)}));if(c>0&&c<=100)document.documentElement.style.setProperty("--corners",String(c/100))}catch(e){}})()`;
