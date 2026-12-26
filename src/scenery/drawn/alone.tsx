import { Stops, useInk } from './draw';
import { Walker } from './shore';

/** Pictures that stand on their own, outside a landscape. */

/** Two people at the end of the jetty, looking out. Part of the closing shot. */
export const Walkers = () => (
  <>
    <path d="M1700 742L968 668L950 664L962 660L1000 660L1700 700Z" fill="var(--sc-structure)" />
    <path d="M1700 716L966 661L1000 657L1700 690Z" fill="var(--sc-deck)" />
    <path d="M1010 668V716M1130 676V742M1290 690V778M1490 706V828" stroke="var(--sc-structure)" strokeWidth="9" />
    <g transform="translate(1026 661) scale(.86)">
      <Walker />
    </g>
    <g transform="translate(990 660) scale(.92)">
      <Walker lantern={false} coat="structure" />
    </g>
  </>
);

/** A lantern on a post, beside the jetty. */
export function Mark() {
  const { id, ink } = useInk();
  return (
    <svg className="drawn-mark" viewBox="0 0 60 300" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id('post')} x1="26" x2="35" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'structure-lit'], [0.5, 'structure'], [1, 'structure']]} />
        </linearGradient>
        <radialGradient id={id('glow')} cx="13" cy="41" r="64" gradientUnits="userSpaceOnUse">
          <Stops of={[[0, 'glow', 0.9], [0.16, 'glow', 0.42], [0.5, 'glow', 0.12], [1, 'glow', 0]]} />
        </radialGradient>
      </defs>
      <circle cx="13" cy="41" r="64" fill={ink('glow')} opacity="var(--sc-lamp, 1)" />
      <path d="M27.4 6H33L34.6 300H25.8Z" fill={ink('post')} />
      <path d="M31 12H12.4V20" stroke="var(--sc-structure)" strokeWidth="2.6" />
      <path d="M6 27L13 20L20 27V52H6Z" fill="var(--sc-structure)" />
      <path d="M8.6 30H17.4V49H8.6Z" fill="var(--sc-glow)" />
      <path d="M13 34C15.4 38 15.6 42 13 46C10.4 42 10.6 38 13 34Z" fill="var(--sc-wall-lit)" />
    </svg>
  );
}

/** Daylight of a window on a plank wall. */
export function Room() {
  return (
    <span className="drawn-room">
      <span className="drawn-window" />
    </span>
  );
}
