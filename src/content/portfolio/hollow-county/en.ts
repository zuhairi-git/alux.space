import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Hollow County',
  subtitle: 'Three games on one engine, with worlds, people and sound made in code',
  appIcon: '/images/portfolio/hollow-county/icon.png',
  roles: ['Game Design', 'Narrative Design', 'Art Direction', '3D in Code', 'Tools & Testing'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Three single-player 3D games in one app' },
    { icon: 'schedule', label: 'Timeline', value: 'December 2026 · 48 commits · in active development' },
    { icon: 'build', label: 'Stack', value: 'TypeScript, three.js (WebGL 2), Vite, Electron, Capacitor' },
    { icon: 'devices', label: 'Platforms', value: 'Web, Windows, macOS, Linux, Android, iOS' },
  ],
  actions: {},
  chapters: [
    {
      key: 'overview',
      title: 'Overview',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'The app opens on three doors. Hollow County: Fracture is a road-trip horror story. Neon Tide is an open city by the sea. Blockout is a battle royale where you build your own cover. They look and play nothing alike, and they run on the same engine.',
            'Every person, car, street, texture and sound is made by code while the game runs. The only pictures in the app are the cards on the opening screen, and those are printed from the games’ own scenes. The project is young and still growing, so this study describes what can be played today and says what is only planned.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '3', label: 'Games in one app', source: 'measured' },
            { value: '3', label: 'Realities in Fracture', source: 'measured' },
            { value: '24', label: 'Story endings so far', source: 'measured' },
            { value: '6', label: 'Platforms from one build', source: 'measured' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/hollow-county/picker.jpg', alt: 'The opening screen, Three worlds, pick one: cards for Hollow County, Neon Tide and Blockout', caption: 'Pick a game' },
            { src: '/images/portfolio/hollow-county/fracture-prime.jpg', alt: 'The Fracture menu in Prime Reality: five friends by a stranded station wagon at night, lightning behind them', caption: 'Hollow County: Fracture' },
          ],
        },
      ],
    },
    {
      key: 'fracture',
      title: 'Fracture: a Look That Changes the Rules',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Summer 1987. A station wagon breaks down outside the Starlite Motor Inn, and the county starts to come apart. Dana and her four friends live through it in one of three realities, chosen on the menu. Each is a complete art style, and each plays by its own rules.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'dark_mode', title: 'Prime Reality', text: 'Night, wet asphalt and red neon. Hunters are lethal, light gives you away and hiding matters most.' },
            { icon: 'tv', title: 'Saturday Morning', text: 'A hand-drawn cartoon. You are knocked out rather than killed, you build faster and you can jump twice.' },
            { icon: 'auto_stories', title: 'Comic-Ink', text: 'A printed comic. Sounds appear as words you can read, and you can jump between panels.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/hollow-county/fracture-toon.jpg', alt: 'The Fracture menu in Saturday Morning: the same friends as cartoon characters on slanted bright panels', caption: 'Saturday Morning' },
            { src: '/images/portfolio/hollow-county/fracture-ink.jpg', alt: 'The Fracture menu in Comic-Ink: a comic page where a creaking door is written as CREEEAK', caption: 'Comic-Ink' },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Case Night is one night at the motel: find the ledger page in Room 12, avoid the Night Manager, who has a key to every door, and get back to the car. Case Files are longer stories of 15 to 25 minutes, with choices that come back later and four to six endings each.',
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'How people are drawn is a separate choice. Besides the lifelike cast there are anime, comic, vinyl, puppet and paper versions of everyone, each sculpted anew rather than recoloured. A style works in every reality and in all three games.',
          ],
        },
        {
          type: 'note',
          label: 'Where it stands',
          text: 'Case Night, Free Roam and five of twenty planned Case Files can be played. The friends beside you are played by the game. Online co-op is planned and not built.',
        },
      ],
    },
    {
      key: 'others',
      title: 'Neon Tide and Blockout',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Neon Tide is the city of Vista Mar: eight avenues by eight, five districts, and a day that lasts 24 minutes. Any car on the street can be yours, the police notice, and six people have your number and want something done. It is free roam only for now.',
            'Blockout drops you on an island with 11 to 23 bots and a closing storm. You gather wood, stone and metal, and turn them into walls, floors and ramps. The bots can fight but do not build yet. A creative mode leaves the storm out.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/hollow-county/neon-tide-driving.jpg', alt: 'Neon Tide: a pink muscle car on a wet avenue at dusk, between neon shop fronts and pedestrians', caption: 'Neon Tide, Ocean Drive' },
            { src: '/images/portfolio/hollow-county/neon-tide-menu.jpg', alt: 'The Neon Tide menu over the pastel hotels and palms of Vista Mar', caption: 'Neon Tide, menu' },
            { src: '/images/portfolio/hollow-county/blockout-drop.jpg', alt: 'Blockout: gliding down to a green island, 51 metres above the ground', caption: 'Blockout, the drop' },
            { src: '/images/portfolio/hollow-county/blockout-creative.jpg', alt: 'Blockout creative mode: placing a wall beside a brick building, with a see-through preview', caption: 'Blockout, creative' },
          ],
        },
      ],
    },
    {
      key: 'engineering',
      title: 'Making It Checkable',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'A branching story breaks quietly. A choice leads nowhere, a line is written that nobody can ever hear. So a checker walks every state each Case File can reach, and fails if an ending cannot be reached or a line cannot be heard.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'account_tree', title: 'Stories checked as graphs', text: 'Every choice in every built case is explored by a tool before anyone plays it.' },
            { icon: 'image', title: 'Nothing ships unseen', text: 'A snapshot harness opens the game in a real browser and photographs each menu, reality and screen size.' },
            { icon: 'devices', title: 'Menus that fit', text: 'Menus are measured in 22 window sizes, from a small phone to a wide monitor.' },
            { icon: 'speed', title: 'Four quality tiers', text: 'The device is profiled at the start. Phones begin one tier lower, to save heat and battery.' },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '64.4k', label: 'Lines of TypeScript', source: 'measured' },
            { value: '439', label: 'Source files', source: 'measured' },
            { value: '48', label: 'Commits', source: 'measured' },
            { value: '6', label: 'Ways to draw the characters', source: 'measured' },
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
            'An art style means more when it changes what you can do. Sound you can read is a style and a rule at once.',
            'One engine for three genres keeps the engine honest: anything that only suits one game does not belong in it.',
            'Stories need tests as much as code does. Broken branches are invisible until someone walks into one.',
            'Saying clearly what is not built yet makes the finished parts easier to trust.',
          ],
        },
      ],
    },
  ],
};

export default study;
