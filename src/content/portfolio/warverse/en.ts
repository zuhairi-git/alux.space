import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'WarVerse',
  subtitle: 'Five battles, three worlds, one set of rules',
  appIcon: '/images/portfolio/warverse/icon.png',
  roles: ['Game Design', 'Interaction Design', '3D in Code', 'Simulation Design', 'Art Direction'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'War games prototype in real-time 3D' },
    { icon: 'schedule', label: 'Timeline', value: 'December 2026 · 26 commits' },
    { icon: 'build', label: 'Stack', value: 'TypeScript, three.js (WebGL 2), Vite, Electron, Capacitor' },
    { icon: 'devices', label: 'Platforms', value: 'Web, Windows, Linux, Android, iOS' },
  ],
  actions: {
    store: {
      label: 'Get it on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.warverse',
    },
  },
  chapters: [
    {
      key: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'First choose how you want to fight, then choose the world to fight in. WarVerse has five kinds of battle and three worlds, and every battle can be played in every world, with a mouse or with a thumb.',
            'It is a prototype, begun in the middle of December 2026. The question it asks is whether one set of rules can feel like three different wars.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '5', label: 'Kinds of battle', source: 'measured' },
            { value: '3', label: 'Worlds', source: 'measured' },
            { value: '30', label: 'Unit types on land, sea and air', source: 'measured' },
            { value: '3', label: 'Difficulties', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'battles',
      title: 'Five Battles',
      blocks: [
        {
          type: 'features',
          items: [
            { icon: 'chess-rook', title: 'Strategic', text: 'Harvest, build a base and command an army through fog of war. Upgrading the headquarters to level 5 opens a Future Era of lasers and hover tanks.' },
            { icon: 'jet-fighter', title: 'Air', text: 'One sortie in four parts, with two wingmen. When a missile closes in, gates appear in the sky and flying through them shakes it off.' },
            { icon: 'biohazard', title: 'Zombie air', text: 'Hunt the hives of an infected coast. Kills bring ammunition but never fuel, so sooner or later you have to land.' },
            { icon: 'ship', title: 'Sea', text: 'Command a destroyer with radar, sonar, missiles and a helicopter, and a submarine somewhere below.' },
            { icon: 'water', title: 'Submarine', text: 'Listen, stay quiet, steer torpedoes by wire and slip away. A ping finds them and tells them where you are.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          items: [
            { src: '/images/portfolio/warverse/army-battle.jpg', alt: 'Strategic battle in Terra Front: two tank columns meet at the edge of a forest beside a power station', caption: 'Strategic, Terra Front' },
            { src: '/images/portfolio/warverse/dogfight.jpg', alt: 'Air battle in Prism Rift: a violet jet hits an enemy in a pink sky, with a large comic KRAK!', caption: 'Air, Prism Rift' },
            { src: '/images/portfolio/warverse/zombie-city.jpg', alt: 'Zombie air battle in Terra Front: a plane fires down a ruined street at a hive in the old town', caption: 'Zombie air, Terra Front' },
            { src: '/images/portfolio/warverse/sea-battle.jpg', alt: 'Sea battle in Arcfoundry: a brass destroyer closes on a corvette at sunset', caption: 'Sea, Arcfoundry' },
            { src: '/images/portfolio/warverse/submarine.jpg', alt: 'Submarine battle: a green submarine 34 metres down, with a torpedo solution on a landing ship', caption: 'Submarine' },
            { src: '/images/portfolio/warverse/plane-parts.jpg', alt: 'Zombie air battle in Arcfoundry: a plane on the ground at night, with one new part to choose from six', caption: 'Fitting a part, Arcfoundry' },
          ],
        },
        {
          type: 'note',
          label: 'One sea, two bridges',
          text: 'The destroyer and the submarine run on the same simulation, seen from opposite sides. The enemy captain knows only what their crew has heard, exactly like you.',
        },
      ],
    },
    {
      key: 'worlds',
      title: 'Three Worlds',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Terra Front is a grounded modern war. Prism Rift is a candy-coloured multiverse where explosions are written out as words. Arcfoundry runs on brass and glowing crystal. Each has its own models, light, sky, interface and names for everything, down to the ore you mine.',
            'What they never have is their own rules. The same seed gives the same battle in all three. A world is a matter of taste, so choosing one can never be a mistake.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          items: [
            { src: '/images/portfolio/warverse/base.jpg', alt: 'A base in Arcfoundry: brass buildings lit by teal crystal on dark paving', caption: 'A base in Arcfoundry' },
            { src: '/images/portfolio/warverse/future-era.jpg', alt: 'The Future Era in Prism Rift: a laser crosses a coral and pink battlefield among the words WHAM! and POW!', caption: 'The Future Era in Prism Rift' },
          ],
        },
      ],
    },
    {
      key: 'touch',
      title: 'War with a Thumb',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Strategy games were made for a mouse, and most of the interface work went into making this one comfortable without it. Tap to command, drag to move the view, pinch to zoom, hold to select a group.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'check_circle', title: 'Building asks first', text: 'A structure is placed as a preview and then confirmed, so a slipped finger costs nothing.' },
            { icon: 'visibility_off', title: 'Controls step back', text: 'The build menu slides away when you touch the map, and flight controls fade when they are not used.' },
            { icon: 'smartphone', title: 'Either way up', text: 'Portrait and landscape both have their own layout, with left-handed flying as an option.' },
            { icon: 'handshake', title: 'Help when landing', text: 'The copilot can fly the whole approach. Touch the controls and you have the plane back at once.' },
          ],
        },
      ],
    },
    {
      key: 'engineering',
      title: 'Engineering',
      blocks: [
        {
          type: 'features',
          items: [
            { icon: 'timer', title: 'The same battle twice', text: 'Simulations run in fixed steps with seeded random numbers, 20 a second on land and sea and 60 in the air.' },
            { icon: 'code', title: 'Orders are data', text: 'The strategic battle can only be changed by commands. That keeps replays and online play possible later; neither is built yet.' },
            { icon: 'deployed_code', title: 'Models made in code', text: 'Units and buildings are modelled in code as chunky die-cast toys, with worn paint and rivets.' },
            { icon: 'speed', title: 'Kind to batteries', text: 'Four quality tiers, a governor that watches frame times, and a 30 fps mode.' },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '24.6k', label: 'Lines of TypeScript', source: 'measured' },
            { value: '161', label: 'Source files', source: 'measured' },
            { value: '26', label: 'Commits', source: 'measured' },
            { value: '0.1.13', label: 'Current version', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'learnings',
      title: 'What I Learned',
      blocks: [
        {
          type: 'list',
          items: [
            'Keeping the rules out of the worlds is what makes fifteen combinations possible for one person.',
            'Two resources that never mix make a better decision than two that do. Ammunition says stay, fuel says go home.',
            'Effects have to leave room for the game. The brightest era was toned down until you could read the battlefield again.',
            'An enemy that knows only what it has heard is a fairer opponent than one that is simply given better aim.',
          ],
        },
      ],
    },
  ],
};

export default study;
