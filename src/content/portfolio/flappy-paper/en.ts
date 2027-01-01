import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Flappy ==Paper==',
  subtitle: 'A paper-craft flyer: one tap, seven worlds, one codebase',
  appIcon: '/images/portfolio/flappy-paper/icon.png',
  roles: ['Game Design', 'Art Direction', 'Kotlin Multiplatform', 'Testing', 'Store Release'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'One-tap arcade game' },
    { icon: 'schedule', label: 'Timeline', value: 'July – December 2026 · 112 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin 2.2, Compose Multiplatform 1.7, Koin, Kotlin/Wasm' },
    { icon: 'devices', label: 'Platforms', value: 'Android' },
  ],
  actions: {
    store: {
      label: 'Get it on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.flappypaper',
    },
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/Cz8BWyH_LRQ',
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
            'A paper plane, a tap to lift it, and a world that is ==folded, cut and layered like a craft table.== The mechanic is as small as a game can be, so everything else has to carry the experience: the worlds, the hazards, the light and the weather.',
            'Seven worlds, eight characters, all scenery and hazards drawn as vector code. There are no image or audio files in the game. It is written in Kotlin Multiplatform and offered on Android.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '7', label: 'Worlds', source: 'measured' },
            { value: '8', label: 'Characters', source: 'measured' },
            { value: '8', label: 'Languages', source: 'measured' },
            { value: '214', label: 'Automated tests', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'play',
      title: 'How It Plays',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Tap, click or press Space to lift the plane through gaps in the terrain. Each obstacle passed is a point, and chains of balloons are worth 15 each. The chains change every 300 points, from balloons to candies, sweets, chocolates, jellies and popsicles, so a long run keeps looking new.',
            'Runs are endless and chase a best score, but a single mistake does not have to end one. An ice-cream pickup gives an extra life, another arrives every 600 points, and a hit is followed by a short invulnerable blink.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'public', title: 'Living hazards', text: 'Monkeys leap, elephants spray, snowmen throw carrots, sharks breach and frogs snipe with their tongues.' },
            { icon: 'gavel', title: 'Fair warnings', text: 'Every hazard telegraphs: the water jet winds up for 0.45 s, the glitch block warns for 0.75 s.' },
            { icon: 'tune', title: 'Difficulty presets', text: 'Relaxed, Classic and Intense change the gap height, spacing, drop rate and extra-life chance.' },
            { icon: 'grid_view', title: 'Crossing', text: 'A seventh world that is a different game: a top-down lane crossing that speeds up 9% per level, drawn in four styles you can switch at any time.' },
          ],
        },
        {
          type: 'note',
          label: 'A deliberate choice',
          text: 'There is no currency and no shop. All eight characters are free and fly the same, so a character is a matter of taste, never of advantage. Medals mark milestones and unlock nothing. A profile adds up every run, and signing in with Google Play Games is optional.',
        },
      ],
    },
    {
      key: 'worlds',
      title: 'Worlds & Art Direction',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Jungle, Mountains, Swamp, Sea, Multiverse and Pixel are flown; Crossing is played on a board. Each world is drawn in Compose DrawScope code as layers of cut paper, and the Pixel world is drawn pixel by pixel, with its own hero, Pip. Crossing comes in Neon, Realistic, Paper and Anime, and none of them changes a rule. A single typeface, Lilita One, ties them together.',
            'The sun’s position drives the time of day, and eight kinds of weather move across the sky. The art rules are written down: scenery is cosmetic only and never touches gameplay code, and a terrain’s visible edge is its collision outline.',
            'A crash is worth a drawing too. The plane crumples, bursts or tears in five different ways, dealt so that no two in a row are the same.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/flappy-paper/01-title.jpg', alt: 'Title screen: a card for the Jungle world with the paper plane, a Start Game button and stamps for all seven worlds below', caption: 'Title' },
            { src: '/images/portfolio/flappy-paper/02-jungle-run.jpg', alt: 'Jungle world: the paper plane flies above a palm towards a chain of fruit, with an elephant waiting below', caption: 'Jungle' },
            { src: '/images/portfolio/flappy-paper/03-multiverse.jpg', alt: 'Multiverse world: the plane collects a chain of badges beside a pink tower with a snowman on top and a comic POP!', caption: 'Multiverse' },
            { src: '/images/portfolio/flappy-paper/04-pixel.jpg', alt: 'Pixel world: Pip, a blue pixel-art bird, follows a chain of gems past a UFO', caption: 'Pixel' },
            { src: '/images/portfolio/flappy-paper/05-mountains.jpg', alt: 'Mountains world: the paper plane follows a chain of balloons past a striped hot-air balloon', caption: 'Mountains' },
            { src: '/images/portfolio/flappy-paper/06-sea.jpg', alt: 'Sea world: the paper plane follows a chain of shells and starfish between two yachts, under an airship', caption: 'Sea' },
            { src: '/images/portfolio/flappy-paper/07-swamp.jpg', alt: 'Swamp world: a frog waits on a green peak as the plane collects drops of marsh light', caption: 'Swamp' },
            { src: '/images/portfolio/flappy-paper/08-crossing.jpg', alt: 'Crossing world in the Neon style: a frog hops between lily pads, logs and lanes of traffic towards its nests, with a level bar', caption: 'Crossing' },
          ],
        },
      ],
    },
    {
      key: 'engineering',
      title: 'Engineering',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'About 95% of the code lives in shared Kotlin. Each platform supplies only small pieces: ads, audio, settings, haptics, a device-performance probe and the back button. The game follows MVVM with a clean split between engine and UI: the engine publishes an immutable snapshot through a StateFlow and the screen only draws it.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'photo_size_select_large', title: 'Same reaction time on every screen', text: 'The plane sits at a fixed lead distance and objects spawn and despawn at the visible edges, so tall phones and wide monitors play the same.' },
            { icon: 'speed', title: 'Smooth at 60, 90 and 120 Hz', text: 'One simulation step per displayed frame, split into fixed sub-steps so fast objects never pass through thin hazards.' },
            { icon: 'layers', title: 'Worlds as rules plus skins', text: 'A world is a WorldRules entry and a WorldSkin. The engine never asks which world it is in.' },
            { icon: 'crop_square', title: 'Hitbox equals art', text: 'Each obstacle has one outline that both collision and drawing use, so what you see is what you hit.' },
          ],
        },
        {
          type: 'heading',
          text: 'Quality as a test suite',
        },
        {
          type: 'prose',
          paragraphs: [
            'A draw-budget test fails the build if a world draws more than it is allowed. Preview tests render every world, a day time-lapse and a weather-by-hour grid to images without launching the game, so art changes are reviewed as pictures.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '48.6k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '7.4k', label: 'Lines of tests', source: 'measured' },
            { value: '−21%', label: 'Android bundle size after R8', source: 'measured' },
            { value: '5', label: 'Graphics tiers, auto-switched', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'inclusive',
      title: 'Comfort & Reach',
      blocks: [
        {
          type: 'chips',
          items: [
            { icon: 'text_fields', label: 'UI scale 0.85× to 1.45×' },
            { icon: 'visibility', label: 'Game elements scale without changing hitboxes' },
            { icon: 'timer', label: 'Graphics and frame-rate caps for battery' },
            { icon: 'smartphone', label: '5 haptic patterns, can be turned off' },
            { icon: 'translate', label: '8 languages' },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Ads appear on Android only: none before the seventh game, then one every third game, and one optional rewarded continue per run. Banners are switched off. The game is made with children in mind, so ads are requested as child-directed, rated G and without an advertising ID.',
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
            '==When the mechanic is one tap, fairness is the design==: telegraphs, extra lives and honest hitboxes do more than difficulty ramps.',
            'Writing art rules down (scenery is cosmetic, edge is collision) let seven worlds grow without breaking the game.',
            'Four art styles can share one set of rules only if the rules never know how they are drawn.',
            'Testing visuals as rendered images catches what unit tests cannot.',
            'Shrinking a release by a fifth was a build setting, not a rewrite, but only once someone measured it.',
          ],
        },
      ],
    },
  ],
};

export default study;
