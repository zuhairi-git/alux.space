import { useId, type ReactNode } from 'react';

/** The pictures on the order page. All are decoration: what they say is also said in words, or does not matter. */

export type Thing = 'lamp' | 'cup' | 'vase' | 'chair' | 'clock';

const THINGS: Record<Thing, ReactNode> = {
  lamp: (
    <>
      <path className="thing-tone" d="M17 9h14l6 15H11z" />
      <path className="thing-line" d="M24 24v13M16 38h16" />
    </>
  ),
  cup: (
    <>
      <path className="thing-tone" d="M12 19h20v9a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9z" />
      <path className="thing-line" d="M32 21h2a5 5 0 0 1 0 10h-2.5M18 14v-3M25 14v-4" />
    </>
  ),
  vase: (
    <>
      <path className="thing-tone" d="M20 20h8c0 4 5 6 5 12a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7c0-6 5-8 5-12z" />
      <path className="thing-line" d="M24 20V9M24 15l-6-5M24 13l5-5" />
    </>
  ),
  chair: (
    <>
      <path className="thing-tone" d="M16 9h16v13H16zM14 25h20v5H14z" />
      <path className="thing-line" d="M16 30v9M32 30v9" />
    </>
  ),
  clock: (
    <>
      <circle className="thing-tone" cx="24" cy="24" r="14" />
      <path className="thing-line" d="M24 15v9l6 4" />
    </>
  ),
};

/** One thing the shop sells, on its tile. */
export const Picture = ({ of }: { of: Thing }) => (
  <svg className="thing" data-of={of} viewBox="0 0 48 48" aria-hidden="true">{THINGS[of]}</svg>
);

const SIGNS = {
  bell: 'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0',
  person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M16.2 16.2 20.5 20.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  next: 'M9.5 6l6 6-6 6',
  check: 'M5 12.5 9.5 17 19 7.5',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  web: 'M3.5 5h17v14h-17zM3.5 9.5h17',
  mobile: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3M11 17.8h2',
} as const;

/** A small sign drawn with one line, in the colour and size of the text it is in. */
export const Sign = ({ of }: { of: keyof typeof SIGNS }) => (
  <svg className="clarity-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={SIGNS[of]} />
  </svg>
);

const ROUTE = 'M92 246H150Q164 246 164 232V214Q164 200 178 200H246Q260 200 260 186V168Q260 154 274 154H312';

/** A soft tile, lit from above, with a glow of its own colour and a solid sign on it. */
function Tile({ kind, children }: { kind: 'van' | 'home'; children: ReactNode }) {
  const id = useId().replace(/[^\w-]/g, '');
  return (
    <>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop className={`tile-${kind}-top`} offset="0" />
          <stop className={`tile-${kind}-foot`} offset="1" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect className={`tile-glow tile-${kind}-glow`} x="-17" y="-8" width="34" height="34" rx="12" filter={`url(#${id}-glow)`} />
      <rect x="-21" y="-21" width="42" height="42" rx="14" fill={`url(#${id}-body)`} />
      <rect x="-20.2" y="-20.2" width="40.4" height="40.4" rx="13.2" fill="none" stroke={`url(#${id}-edge)`} strokeWidth="1.6" />
      {children}
    </>
  );
}

/** A part of a town, the road the order takes through it, the van and the door. What counts is in the middle, for the edges get cut. */
export const TownMap = () => (
  <svg className="map" viewBox="0 -23 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path className="map-park" d="M178 260h180v160H178z" />
    <path className="map-road" d="M-20 246H420M164-20V420M260-20V246M-20 154H420M-20 60H420M344-20V246" />
    <path className="map-way" d={ROUTE} />
    <path className="map-route" d={ROUTE} pathLength={100} />
    <g className="map-start"><circle cx="92" cy="246" r="8" /></g>
    <g className="map-van">
      <rect className="map-ring" x="-21" y="-21" width="42" height="42" rx="14" />
      <Tile kind="van">
        <path className="tile-sign" d="M-12-7H1.5V5H-12zM5-3H8.5L12 1V5H5z" />
        <g className="tile-wheels"><circle cx="-6" cy="6.5" r="3.3" /><circle cx="7.5" cy="6.5" r="3.3" /></g>
      </Tile>
    </g>
    <g className="map-home" transform="translate(312 154)">
      <Tile kind="home">
        <path className="tile-sign" d="M-9-1.5 0-9.5 9-1.5V9H3V4a3 3 0 0 0-6 0V9H-9z" />
      </Tile>
    </g>
  </svg>
);
