/**
 * The level of motion, decided in <head> before the first paint.
 *
 * One switch, one truth: `alux.motion` is the visitor's own choice ("on" or "off"), and the
 * older pause of the world atmospheres (`alux.ambient`, <html data-ambient="paused">) says
 * the same thing. Either one switched off means "still". motion.ts keeps the two in step.
 */
export const MOTION_STORAGE_KEY = 'alux.motion';
export const AMBIENT_STORAGE_KEY = 'alux.ambient';
export const COARSE_QUERY = '(max-width: 1023px), (hover: none), (pointer: coarse)';
export const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

/** Runs in <head>, after the world's own script, so layouts that depend on the level never jump. */
export const motionScript = `(function(){try{var d=document.documentElement,m=function(q){return window.matchMedia(q).matches},s=null,a=null;try{s=localStorage.getItem(${JSON.stringify(MOTION_STORAGE_KEY)});a=localStorage.getItem(${JSON.stringify(AMBIENT_STORAGE_KEY)})}catch(e){}var off=s==="off"||a==="paused",still=off||(s!=="on"&&m(${JSON.stringify(REDUCED_QUERY)}));if(off)d.setAttribute("data-ambient","paused");d.setAttribute("data-motion",still?"still":m(${JSON.stringify(COARSE_QUERY)})?"light":"full")}catch(e){}})()`;
