import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Hollow ==County==',
  subtitle: 'Three games on one engine, with worlds, people and sound made in code',
  appIcon: '/images/portfolio/hollow-county/icon.png',
  roles: ['Game Design', 'Narrative Design', 'Art Direction', '3D in Code', 'Tools & Testing'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Three single-player 3D games in one app' },
    { icon: 'schedule', label: 'Timeline', value: 'December 2026 · 48 commits · in active development' },
    { icon: 'build', label: 'Stack', value: 'TypeScript, three.js (WebGL 2), Vite, Electron, Capacitor' },
    { icon: 'devices', label: 'Platforms', value: 'Android, in beta' },
  ],
  actions: {
    store: {
      label: 'Get the beta on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.hollowcountry',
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
            'The app opens on three doors. Hollow County: Fracture is a road-trip horror story. Neon Tide is an open city by the sea. Blockout is a battle royale where you build your own cover. They look and play nothing alike, and ==they run on the same engine.==',
            'Every person, car, street, texture and sound is made by code while the game runs. The only pictures in the app are the cards on the opening screen and the clothes on the shop’s rail, and those are printed from the games’ own scenes. The project is young and still growing, so this study describes what can be played today and says what is only planned.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '3', label: 'Games in one app', source: 'measured' },
            { value: '3', label: 'Realities in Fracture', source: 'measured' },
            { value: '92', label: 'Story endings', source: 'measured' },
            { value: '20', label: 'Cases to solve', source: 'measured' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/hollow-county/picker.jpg', alt: 'The opening screen, Three worlds, pick one: cards for Hollow County, Neon Tide and Blockout', caption: 'Pick a game' },
            { src: '/images/portfolio/hollow-county/fracture-prime.jpg', alt: 'The Fracture menu in Prime Reality: the five friends by a stranded station wagon at night, lightning behind them', caption: 'Hollow County: Fracture' },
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
            { src: '/images/portfolio/hollow-county/fracture-toon.jpg', alt: 'The Fracture menu in Saturday Morning: the same friends drawn as anime on slanted bright panels', caption: 'Saturday Morning' },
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
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/hollow-county/case-files.jpg', alt: 'The Case Files screen: a notebook page listing the cases as ideas to try, beside the first case, The Longest Red Light, with a hand-drawn map', caption: 'Twenty cases, one list of ideas' },
            { src: '/images/portfolio/hollow-county/case-lawn.jpg', alt: 'Dana stands on a lawn at night before a peeling red hall with lit windows, among strings of lamps and guests in evening dress', caption: 'Five Accounts of the Same Garden, in Prime' },
            { src: '/images/portfolio/hollow-county/case-river.jpg', alt: 'Dana steers a small boat down a wide river at dusk with her friends sitting in the bow', caption: 'Where the River Wears Thin, in Prime' },
            { src: '/images/portfolio/hollow-county/case-arch.jpg', alt: 'Dana, Jo and Wes at a stone arch under pink clouds, drawn as anime, with a lane of tall hedges behind it', caption: 'Five Accounts of the Same Garden, in Saturday Morning' },
            { src: '/images/portfolio/hollow-county/case-train.jpg', alt: 'A train carriage drawn as a comic: the words Clank, Knock Knock and Fweeeee hang in the air, and a sign reads Don’t give her your name', caption: 'Whistle Stop, in Comic-Ink' },
            { src: '/images/portfolio/hollow-county/case-road.jpg', alt: 'The station wagon from behind on an empty desert road, drawn as a comic with printed dots in the sky', caption: 'Her Coat on the Stone, in Comic-Ink' },
          ],
        },
        {
          type: 'note',
          label: 'Where it stands',
          text: 'Case Night, Free Roam and all twenty Case Files can be played. The friends beside you are played by the game. Online co-op is planned and not built.',
        },
      ],
    },
    {
      key: 'friends',
      title: 'Five Friends, Drawn Three Ways',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'You play Dana, who was driving. Marcus, Jo, Wes and Priya are played by the game: they walk with you, hide when you hide, and talk about what they see.',
            'All five were rebuilt in December 2026. These pictures are posed with the game’s own models and light.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/hollow-county/friends-prime.jpg', alt: 'Wes, Dana, Marcus and Priya stand around the open back of a station wagon at night while Jo sits on the tailgate, and a thin figure with red eyes waits in the fog behind them', caption: 'Jo, Wes, Dana, Marcus and Priya', wide: true },
            { src: '/images/portfolio/hollow-county/hero-dana.jpg', alt: 'Dana: long plum hair, gold earrings and an orange shirt', caption: 'Dana, who took the wrong exit' },
            { src: '/images/portfolio/hollow-county/hero-marcus.jpg', alt: 'Marcus: a swept red-brown quiff, a white T-shirt and a coral jacket', caption: 'Marcus, with the tapes and the jokes' },
            { src: '/images/portfolio/hollow-county/hero-jo.jpg', alt: 'Jo: long blonde hair, round glasses and a red hoodie', caption: 'Jo, with the camera and the map' },
            { src: '/images/portfolio/hollow-county/hero-wes.jpg', alt: 'Wes: a tall orange quiff, a beard, black glasses and a mustard hoodie', caption: 'Wes, who keeps the wagon running' },
            { src: '/images/portfolio/hollow-county/hero-priya.jpg', alt: 'Priya: a cloud of pink curls and a lilac hoodie', caption: 'Priya, who hears the radio first' },
            { src: '/images/portfolio/hollow-county/lineup-clay.jpg', alt: 'The five friends side by side in the clay style: Dana with folded arms, Marcus with hands in his pockets, Jo with a laptop, Wes with a mug and Priya with a phone', caption: 'All five, in clay' },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Each reality has its own way of drawing people. Prime models them in soft clay, Saturday Morning draws them as anime, and Comic-Ink inks and prints those same drawn people as a comic. That is only the default: any of the three styles works in every reality and in all three games.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/hollow-county/friends-toon.jpg', alt: 'The same scene as an anime series: the five friends by the wagon under a painted violet sky', caption: 'Anime, in Saturday Morning' },
            { src: '/images/portfolio/hollow-county/friends-ink.jpg', alt: 'The same scene as a printed comic: heavy black shadows, printed dots and a green night sky', caption: 'Comic, in Comic-Ink' },
            { src: '/images/portfolio/hollow-county/lineup-anime.jpg', alt: 'The five friends side by side in the anime style, slim and long-legged, in loose coats', caption: 'The anime cast' },
            { src: '/images/portfolio/hollow-county/lineup-comic.jpg', alt: 'The five friends side by side in the comic style, in loud flat colour with black outlines and dots', caption: 'The comic cast' },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Route 9 Thrift, the shop, has three more outfits for each of them. An outfit can be rented for three nights or kept for good, and it is paid for in trading stamps that you earn by playing. What somebody wears never changes how a night plays.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/hollow-county/shop-prime.jpg', alt: 'The shop at night under a neon Route 9 Thrift sign: Dana stands on a round stage in a yellow raincoat, with four outfits on a rail and a price tag', caption: 'Route 9 Thrift, in Prime', wide: true },
            { src: '/images/portfolio/hollow-county/shop-toon.jpg', alt: 'The shop as anime, with a striped awning: Marcus tries on a cream letter jacket', caption: 'Saturday Morning' },
            { src: '/images/portfolio/hollow-county/shop-ink.jpg', alt: 'The shop as a comic page: Priya tries on a yellow top and violet trousers', caption: 'Comic-Ink' },
          ],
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
            { src: '/images/portfolio/hollow-county/neon-tide-pier.jpg', alt: 'Neon Tide: a Ferris wheel lit in pink and white on a pier at night, between strings of coloured lights, with a small crowd under it', caption: 'Neon Tide, the pier' },
            { src: '/images/portfolio/hollow-county/blockout-drop.jpg', alt: 'Blockout: gliding down to a green island, 51 metres above the ground', caption: 'Blockout, the drop' },
            { src: '/images/portfolio/hollow-county/blockout-fight.jpg', alt: 'Blockout: aiming a burst rifle at another player on a path below a village of brick domes', caption: 'Blockout, a fight' },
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
            { value: '3', label: 'Ways to draw the characters', source: 'measured' },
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
            '==One engine for three genres keeps the engine honest==: anything that only suits one game does not belong in it.',
            'Stories need tests as much as code does. Broken branches are invisible until someone walks into one.',
            'Saying clearly what is not built yet makes the finished parts easier to trust.',
          ],
        },
      ],
    },
  ],
};

export default study;
