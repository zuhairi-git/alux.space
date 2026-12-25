import React from 'react';
import type { ProjectSlug } from './ProjectScope';

/**
 * ProjectCover — the generated cover for a project (strategy §5.3).
 *
 * Each project has one motif, drawn in that project's accent on a wash of the
 * same colour. No photograph, so a cover reads at card size and at hero size,
 * follows the theme, and is the site's own. The project name is set by the
 * component that places the cover, in the display face.
 *
 * Every motif is drawn in a 400 × 250 box with `currentColor`, which this
 * component sets to the project accent.
 */

const O = { faint: 0.15, soft: 0.3, mid: 0.55, strong: 0.9 };

const MOTIFS: Record<ProjectSlug, React.ReactNode> = {
  // Lanes: work moving across swimlanes.
  workflow: (
    <g fill="currentColor">
      {[60, 105, 150, 195].map((y) => (
        <rect key={y} x="40" y={y - 0.5} width="320" height="1" opacity={O.faint} />
      ))}
      <rect x="40" y="48" width="120" height="24" rx="12" opacity={O.strong} />
      <rect x="176" y="48" width="70" height="24" rx="12" opacity={O.mid} />
      <rect x="262" y="48" width="98" height="24" rx="12" opacity={O.soft} />
      <rect x="40" y="93" width="64" height="24" rx="12" opacity={O.mid} />
      <rect x="120" y="93" width="150" height="24" rx="12" opacity={O.strong} />
      <rect x="40" y="138" width="180" height="24" rx="12" opacity={O.soft} />
      <rect x="236" y="138" width="60" height="24" rx="12" opacity={O.strong} />
      <rect x="40" y="183" width="90" height="24" rx="12" opacity={O.strong} />
      <rect x="146" y="183" width="110" height="24" rx="12" opacity={O.mid} />
    </g>
  ),

  // Sparkline: a price series over a quiet grid.
  'market-intelligence': (
    <g>
      {[70, 120, 170].map((y) => (
        <rect key={y} x="30" y={y} width="340" height="1" fill="currentColor" opacity={O.faint} />
      ))}
      <polygon
        points="30,180 70,160 110,170 150,120 190,135 230,90 270,105 310,60 370,45 370,210 30,210"
        fill="currentColor"
        opacity="0.12"
      />
      <polyline
        points="30,180 70,160 110,170 150,120 190,135 230,90 270,105 310,60 370,45"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="370" cy="45" r="6" fill="currentColor" />
    </g>
  ),

  // Match ring: how well a job fits.
  jobseeking: (
    <g fill="none" stroke="currentColor">
      <circle cx="200" cy="125" r="72" strokeWidth="14" opacity={O.faint} />
      <circle
        cx="200"
        cy="125"
        r="72"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="398 55"
        transform="rotate(-90 200 125)"
      />
      <circle cx="200" cy="125" r="38" fill="currentColor" stroke="none" opacity="0.14" />
      <circle cx="200" cy="125" r="8" fill="currentColor" stroke="none" />
    </g>
  ),

  // Priority matrix: items weighed on two axes.
  'healthcare-prioritization': (
    <g>
      <rect x="60" y="35" width="280" height="180" rx="12" fill="none" stroke="currentColor" strokeWidth="1.5" opacity={O.soft} />
      <rect x="199.5" y="35" width="1" height="180" fill="currentColor" opacity={O.soft} />
      <rect x="60" y="124.5" width="280" height="1" fill="currentColor" opacity={O.soft} />
      <g fill="currentColor">
        <circle cx="272" cy="80" r="22" opacity={O.strong} />
        <circle cx="128" cy="88" r="12" opacity={O.mid} />
        <circle cx="142" cy="168" r="16" opacity={O.mid} />
        <circle cx="290" cy="172" r="9" opacity={O.soft} />
      </g>
    </g>
  ),

  // Focus ring: a control with visible focus.
  accessibility: (
    <g fill="none" stroke="currentColor">
      <rect x="92" y="57" width="216" height="136" rx="44" strokeWidth="2" opacity={O.faint} />
      <rect x="110" y="75" width="180" height="100" rx="30" strokeWidth="4" />
      <rect x="126" y="91" width="148" height="68" rx="16" fill="currentColor" stroke="none" opacity={O.strong} />
    </g>
  ),

  // Economy curve: growth over stepped investment.
  'game-strategy': (
    <g>
      <g fill="currentColor" opacity="0.18">
        <rect x="80" y="198" width="30" height="12" rx="3" />
        <rect x="136" y="186" width="30" height="24" rx="3" />
        <rect x="192" y="166" width="30" height="44" rx="3" />
        <rect x="248" y="130" width="30" height="80" rx="3" />
        <rect x="304" y="72" width="30" height="138" rx="3" />
      </g>
      <rect x="50" y="210" width="310" height="1.5" fill="currentColor" opacity={O.soft} />
      <path d="M50 202 C150 198, 240 172, 350 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="350" cy="48" r="6" fill="currentColor" />
    </g>
  ),

  // Split pane: prompt on the left, interface on the right.
  promptforge: (
    <g fill="currentColor">
      <rect x="40" y="40" width="320" height="170" rx="14" fill="none" stroke="currentColor" strokeWidth="1.5" opacity={O.soft} />
      <rect x="184.5" y="40" width="1" height="170" opacity={O.soft} />
      <rect x="60" y="66" width="100" height="8" rx="4" opacity={O.strong} />
      <rect x="60" y="86" width="80" height="8" rx="4" opacity={O.mid} />
      <rect x="60" y="106" width="105" height="8" rx="4" opacity={O.mid} />
      <rect x="60" y="126" width="60" height="8" rx="4" opacity={O.soft} />
      <rect x="205" y="62" width="135" height="40" rx="8" opacity={O.soft} />
      <rect x="205" y="112" width="62" height="36" rx="8" opacity={O.mid} />
      <rect x="277" y="112" width="63" height="36" rx="8" opacity={O.strong} />
      <rect x="205" y="158" width="135" height="30" rx="8" opacity={O.faint} />
    </g>
  ),

  // Token grid: a scale of values.
  axiom: (
    <g fill="currentColor">
      {Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 8 }, (_, column) => (
          <rect
            key={`${row}-${column}`}
            x={76 + column * 32}
            y={49 + row * 32}
            width="24"
            height="24"
            rx="5"
            opacity={[0.15, 0.3, 0.5, 0.75, 1][(row * 7 + column * 3) % 5]}
          />
        ))
      )}
    </g>
  ),

  // Dial: how much autonomy the agent has.
  delegate: (
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M90 185 A110 110 0 0 1 310 185" strokeWidth="14" opacity={O.faint} />
      <path d="M90 185 A110 110 0 0 1 234 80" strokeWidth="14" />
      <line x1="200" y1="185" x2="228" y2="99" strokeWidth="4" />
      <circle cx="200" cy="185" r="10" fill="currentColor" stroke="none" />
    </g>
  ),

  // Before and after: the same measures, paired.
  'intelligence-by-design': (
    <g fill="currentColor">
      {[
        [70, 130, 60],
        [150, 110, 40],
        [230, 150, 70],
        [310, 120, 35],
      ].map(([x, before, after]) => (
        <g key={x}>
          <rect x={x} y={205 - before} width="24" height={before} rx="4" opacity={O.soft} />
          <rect x={x + 30} y={205 - after} width="24" height={after} rx="4" opacity={O.strong} />
        </g>
      ))}
      <rect x="50" y="205" width="310" height="1.5" opacity={O.soft} />
    </g>
  ),

  // Turn pair: a question and its answer.
  'prompt-as-ux': (
    <g fill="currentColor">
      <rect x="56" y="52" width="196" height="60" rx="20" opacity={O.soft} />
      <rect x="78" y="72" width="120" height="8" rx="4" opacity={O.mid} />
      <rect x="78" y="88" width="84" height="8" rx="4" opacity={O.mid} />
      <rect x="148" y="134" width="196" height="64" rx="20" opacity={O.strong} />
      <rect x="170" y="154" width="140" height="8" rx="4" fill="var(--background)" opacity="0.7" />
      <rect x="170" y="170" width="96" height="8" rx="4" fill="var(--background)" opacity="0.7" />
    </g>
  ),

  // Drain: a battery emptying as the corridor climbs.
  'drone-drift': (
    <g fill="currentColor">
      <path d="M150 230 C 130 170, 270 140, 240 80 S 230 30, 250 20" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" opacity={O.faint} />
      <rect x="58" y="70" width="56" height="110" rx="10" fill="none" stroke="currentColor" strokeWidth="5" opacity={O.mid} />
      <rect x="74" y="60" width="24" height="10" rx="3" opacity={O.mid} />
      <rect x="66" y="140" width="40" height="32" rx="5" opacity={O.strong} />
      <rect x="66" y="118" width="40" height="16" rx="5" opacity={O.soft} />
      <g opacity={O.strong}>
        <rect x="222" y="112" width="40" height="14" rx="7" />
        <rect x="196" y="104" width="34" height="5" rx="2.5" />
        <rect x="254" y="104" width="34" height="5" rx="2.5" />
        <circle cx="242" cy="134" r="7" />
      </g>
      {[300, 320, 340].map((x, i) => (
        <rect key={x} x={x} y={150 + i * 14} width="6" height="18" rx="3" opacity={O.soft} />
      ))}
    </g>
  ),

  // Folds: a paper plane over layered cut-paper hills.
  'flappy-paper': (
    <g fill="currentColor">
      <path d="M0 250 L0 200 Q 80 150 160 200 T 320 190 T 400 180 L400 250 Z" opacity={O.faint} />
      <path d="M0 250 L0 220 Q 100 180 200 225 T 400 210 L400 250 Z" opacity={O.soft} />
      <path d="M150 112 L270 72 L206 140 Z" opacity={O.strong} />
      <path d="M150 112 L206 140 L196 118 Z" opacity={O.mid} />
      {[90, 112, 134].map((x, i) => (
        <circle key={x} cx={x - 20} cy={130 + i * 6} r={3} opacity={O.soft} />
      ))}
      <circle cx="318" cy="62" r="16" opacity={O.mid} />
    </g>
  ),

  // Pour: balls falling through multiplier gates into a cup.
  'mug-squads': (
    <g fill="currentColor">
      {[
        [70, 60, 80],
        [170, 60, 80],
        [270, 60, 80],
        [110, 110, 90],
        [220, 110, 90],
      ].map(([x, y, w], i) => (
        <rect key={i} x={x} y={y} width={w} height="14" rx="7" opacity={i === 2 ? O.strong : O.soft} />
      ))}
      {[[120, 90], [200, 92], [250, 140], [180, 146], [214, 168]].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" opacity={O.mid} />
      ))}
      <path d="M150 180 L250 180 L240 230 L160 230 Z" opacity={O.strong} />
      <path d="M250 192 Q 280 192 278 208 Q 276 222 246 220" fill="none" stroke="currentColor" strokeWidth="8" opacity={O.strong} />
    </g>
  ),

  // Scale: a ruler measuring the curve of a small world.
  quanto: (
    <g fill="currentColor">
      <circle cx="200" cy="125" r="62" opacity={O.mid} />
      <ellipse cx="200" cy="125" rx="130" ry="34" fill="none" stroke="currentColor" strokeWidth="8" opacity={O.soft} transform="rotate(-14 200 125)" />
      {Array.from({ length: 11 }, (_, i) => 60 + i * 28).map((x, i) => (
        <rect key={x} x={x} y="214" width="2.5" height={i % 5 === 0 ? 22 : 12} opacity={O.strong} />
      ))}
      <rect x="56" y="212" width="290" height="2.5" opacity={O.strong} />
      <circle cx="330" cy="56" r="5" opacity={O.soft} />
      <circle cx="80" cy="70" r="4" opacity={O.soft} />
    </g>
  ),

  // Angle: a cue ball sent off the cushion into a corner pocket.
  'cue-masters': (
    <g fill="currentColor">
      <rect x="50" y="35" width="300" height="180" rx="22" fill="none" stroke="currentColor" strokeWidth="14" opacity={O.soft} />
      {[62, 338].flatMap((x) => [47, 203].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="13" opacity={O.mid} />))}
      <path d="M118 166 L208 50 L330 194" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" opacity={O.mid} />
      <circle cx="118" cy="166" r="14" opacity={O.strong} />
      <circle cx="282" cy="138" r="14" opacity={O.mid} />
      <rect x="20" y="198" width="86" height="6" rx="3" transform="rotate(-52 100 190)" opacity={O.strong} />
    </g>
  ),

  // Seam: a road to the horizon, split between two realities.
  'hollow-county': (
    <g fill="currentColor">
      <path d="M0 140 L70 96 L128 132 L186 104 L186 250 L0 250 Z" opacity={O.soft} />
      <path d="M214 104 L262 128 L330 84 L400 138 L400 250 L214 250 Z" opacity={O.faint} />
      <path d="M190 140 L210 140 L280 250 L120 250 Z" opacity={O.mid} />
      <path d="M206 10 L184 62 L208 74 L186 124 L214 142 L192 196 L206 240" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" opacity={O.strong} />
      <circle cx="92" cy="54" r="7" opacity={O.mid} />
      <path d="M318 34 A20 20 0 1 0 334 62 A16 16 0 0 1 318 34 Z" opacity={O.strong} />
    </g>
  ),

  // Vanishing point: a road running into a low striped sun.
  'horizon-racer': (
    <g fill="currentColor">
      <path d="M130 140 A70 70 0 0 1 270 140 Z" opacity={O.mid} />
      {[104, 118, 131].map((y, i) => (
        <rect key={y} x="126" y={y} width="148" height={3 + i} fill="var(--surface-2)" />
      ))}
      <rect x="20" y="140" width="360" height="2.5" opacity={O.strong} />
      <path d="M190 144 L210 144 L340 250 L60 250 Z" opacity={O.soft} />
      {[[154, 14, 3], [178, 20, 5], [210, 30, 8]].map(([y, h, w]) => (
        <rect key={y} x={200 - w / 2} y={y} width={w} height={h} rx="1.5" opacity={O.strong} />
      ))}
      <path d="M20 200 L150 144 M380 200 L250 144" fill="none" stroke="currentColor" strokeWidth="2" opacity={O.faint} />
    </g>
  ),

  // Break: a striped sweet split in two.
  'sugar-break': (
    <g fill="currentColor">
      <g transform="translate(-10 6)">
        <path d="M200 50 A75 75 0 0 0 200 200 L186 162 L208 128 L184 92 Z" opacity={O.strong} />
        <path d="M150 72 Q 168 106 128 118 M140 170 Q 168 148 184 176" fill="none" stroke="var(--surface-2)" strokeWidth="9" strokeLinecap="round" opacity="0.7" />
      </g>
      <g transform="translate(14 -6)">
        <path d="M200 50 A75 75 0 0 1 200 200 L186 162 L208 128 L184 92 Z" opacity={O.mid} />
        <path d="M250 72 Q 226 100 268 118 M262 170 Q 236 146 214 172" fill="none" stroke="var(--surface-2)" strokeWidth="9" strokeLinecap="round" opacity="0.7" />
      </g>
      <path d="M196 20 L210 26 L200 38 Z" opacity={O.strong} />
      <path d="M190 214 L204 218 L194 230 Z" opacity={O.mid} />
      {[[74, 80], [92, 186], [322, 66], [336, 176]].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="6" opacity={O.soft} />
      ))}
    </g>
  ),

  // Shelves: coins riding ledges down to a chest.
  unhoard: (
    <g fill="currentColor">
      <path d="M70 30 H330 V130 H290 V220 H110 V130 H70 Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" opacity={O.soft} />
      <rect x="82" y="96" width="110" height="14" rx="5" opacity={O.mid} />
      <rect x="206" y="136" width="74" height="14" rx="5" opacity={O.mid} />
      <circle cx="108" cy="78" r="16" opacity={O.strong} />
      <circle cx="146" cy="78" r="16" opacity={O.strong} />
      <circle cx="238" cy="118" r="16" opacity={O.strong} />
      <path d="M204 103 H262 M252 94 L262 103 L252 112" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={O.mid} />
      <path d="M130 184 Q 130 170 144 170 H176 Q 190 170 190 184 Z" opacity={O.strong} />
      <rect x="130" y="188" width="60" height="26" rx="4" opacity={O.strong} />
    </g>
  ),

  // Domains: air, land and sea on one sweep of the radar.
  warverse: (
    <g fill="currentColor">
      {[100, 68, 36].map((r) => (
        <circle key={r} cx="200" cy="125" r={r} fill="none" stroke="currentColor" strokeWidth="2" opacity={O.soft} />
      ))}
      <path d="M200 125 L200 25 A100 100 0 0 1 286.6 75 Z" opacity={O.soft} />
      <rect x="199" y="25" width="2.5" height="100" opacity={O.strong} />
      <path d="M252 62 L262 84 L252 79 L242 84 Z" opacity={O.strong} />
      <rect x="132" y="112" width="30" height="16" rx="4" opacity={O.strong} />
      <rect x="150" y="106" width="24" height="5" rx="2.5" opacity={O.strong} />
      <path d="M204 172 H250 L241 186 H213 Z" opacity={O.mid} />
      <rect x="222" y="160" width="10" height="11" rx="2" opacity={O.mid} />
      <circle cx="200" cy="125" r="5" />
    </g>
  ),
};

export default function ProjectCover({
  slug,
  className = '',
}: {
  slug: ProjectSlug;
  className?: string;
}) {
  // The motif is positioned inside the cover, so the cover must be positioned
  // too. A caller that places it with `absolute` already has that.
  const positioned = className.split(' ').some((name) => ['absolute', 'fixed', 'relative'].includes(name));

  return (
    <div
      data-project={slug}
      aria-hidden="true"
      className={`${positioned ? '' : 'relative '}overflow-hidden bg-[var(--surface-2)] ${className}`}
    >
      <div className="absolute inset-0 bg-[var(--project-tint)]" />
      <svg
        viewBox="0 0 400 250"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full text-[var(--project-accent)]"
      >
        {MOTIFS[slug]}
      </svg>
    </div>
  );
}
