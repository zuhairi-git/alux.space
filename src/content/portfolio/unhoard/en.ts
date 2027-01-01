import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==Unhoard==',
  subtitle: 'A shelf puzzle where every move does the same thing every time',
  appIcon: '/images/portfolio/unhoard/icon.png',
  roles: ['Game Design', 'Puzzle Design', 'Visual Design', 'Accessibility', 'Kotlin Multiplatform'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Logic puzzle game' },
    { icon: 'schedule', label: 'Timeline', value: 'July – December 2026 · 28 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin, Compose Multiplatform, Canvas, Kotlin/Wasm' },
    { icon: 'devices', label: 'Platforms', value: 'Android' },
  ],
  actions: {
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/t6io9v8wS48',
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
            'Slide a shelf, and whatever stands on it rides along. When it runs out of shelf, it falls. Bring every treasure home to its chest. That is the whole game, and ==the thinking is in the order.==',
            'There are 48 puzzles in four dens, each kept by an animal that collects things, and a new puzzle every day. Nothing depends on speed or luck, and undo is free and unlimited.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '48', label: 'Puzzles in 4 dens', source: 'measured' },
            { value: '19', label: 'Moves in the longest solution', source: 'measured' },
            { value: '32', label: 'Curios to collect', source: 'measured' },
            { value: '7', label: 'Languages', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'rewrite',
      title: 'Starting Over',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Unhoard used to be a different game. You pulled pins, and physics dropped a pile of treasure. It looked lively and it was unfair: the same move could win once and lose the next time, depending on how the pile happened to fall. A puzzle you cannot think through is not a puzzle.',
            'So I replaced the heart of it. Pieces now move on a grid by exact rules, and a move always does the same thing. The dens, the keepers and the coins stayed. The luck went.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'fact_check', title: 'The shortest answer is a fact', text: 'Every board is solved completely by search when the tests run, so its best score is proven rather than estimated.' },
            { icon: 'lightbulb', title: 'Hints from where you are', text: 'A hint is worked out from your current position, not from a stored answer you may have left ten moves ago.' },
            { icon: 'replay', title: 'Undo without a price', text: 'Go back as far as you like. Trying things out is how a puzzle is learned.' },
            { icon: 'thumb_up', title: 'No losing screen', text: 'When a treasure is lost the board says so and offers the way back. Nothing covers the puzzle to tell you that you failed.' },
          ],
        },
      ],
    },
    {
      key: 'dens',
      title: 'Four Dens',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Each den adds one idea at a time. The Magpie’s Nest teaches shelves, pits and rocks. The Dragon’s Hoard brings lava, and bombs that open cracked walls. The Raccoon’s Junkyard has lifts, keys and fussy chests. The Owl’s Study links shelves by gears, and passes things on through rings.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/unhoard/nest.jpg', alt: 'Magpie’s Nest, level 8: coins and rocks on wooden shelves above a chest, with 5 as the shortest solution', caption: 'Magpie’s Nest' },
            { src: '/images/portfolio/unhoard/hoard.jpg', alt: 'Dragon’s Hoard, level 6: two coins, a bomb and a pit of lava in a purple stone wall', caption: 'Dragon’s Hoard' },
            { src: '/images/portfolio/unhoard/junkyard.jpg', alt: 'Raccoon’s Junkyard, level 6: red gems, a rock and a lift between riveted metal walls', caption: 'Raccoon’s Junkyard' },
            { src: '/images/portfolio/unhoard/study.jpg', alt: 'Owl’s Study, level 10: crystal orbs, a green key and a gate among bookshelves', caption: 'Owl’s Study' },
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'star', label: 'One star: save everything' },
            { icon: 'star', label: 'Two stars: in a few moves' },
            { icon: 'diamond', label: 'Three stars: the shortest way' },
            { icon: 'event', label: 'A daily puzzle that works offline' },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'The pins are back too, as a second game called Pull the Pin. It has 36 boards of gems, lava and water, and this time it follows exact rules, with no physics and no chance.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/unhoard/games.jpg', alt: 'The game picker: a card for Sliding Shelves with a small board, stars earned and a gold Play button', caption: 'Choose a game' },
            { src: '/images/portfolio/unhoard/pins-home.jpg', alt: 'The Pull the Pin levels: numbered gold coins on a panel for each den, with level 14 next', caption: 'Pull the Pin' },
            { src: '/images/portfolio/unhoard/pins-hoard.jpg', alt: 'Pull the Pin, level 14: lava, water and gems held by pins above two owls and a chest', caption: 'Level 14' },
            { src: '/images/portfolio/unhoard/pins-study.jpg', alt: 'Pull the Pin, level 32: lava, water, gems and owls in small rooms above a chest and a pit of spikes', caption: 'Level 32' },
          ],
        },
      ],
    },
    {
      key: 'interface',
      title: 'An Interface Carved from Wood',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The map is a hollow cut through a wall, drawn by the same code that draws a board. A short set of rules holds the look together. Only one thing on a screen is gold, and it is the thing to press. Icons are the real pieces from the game. Buttons move when you touch them, because everything else in this world does.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/unhoard/path.jpg', alt: 'The map: a road of numbered coins winding up through a wooden wall, with a gold Play button for level 8', caption: 'The road' },
            { src: '/images/portfolio/unhoard/tutorial.jpg', alt: 'Level 1: a hand shows how to drag a shelf while the magpie explains that things fall when the shelf ends', caption: 'First lesson' },
            { src: '/images/portfolio/unhoard/level-card.jpg', alt: 'The card for level 8, with a small picture of the board and the goal for each star', caption: 'Level card' },
            { src: '/images/portfolio/unhoard/collection.jpg', alt: 'The collection: 4 of 32 curios found, on a shelf for each den', caption: 'Curios' },
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'accessibility', title: 'Playable without dragging', text: 'Every shelf can also be moved by keyboard or screen reader.' },
            { icon: 'swipe', title: 'Room for fingers', text: 'Touch targets are at least 48 dp, and reduced motion is respected.' },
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
            'The rules live in a shared module that knows nothing about screens. The same code plays the game, proves the levels and gives the hints. A tool called Forge uses it to find new boards. It changes a board one thing at a time, keeps what makes the solution longer and the wrong turnings more tempting, and then takes away every piece that is not needed.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '14.9k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '56', label: 'Automated tests', source: 'measured' },
            { value: '68', label: 'Source files', source: 'measured' },
            { value: '1.0.6', label: 'Current version', source: 'measured' },
          ],
        },
        {
          type: 'note',
          label: 'Still open',
          text: 'The rewrite is new. It has been checked in tests and on rendered screens, but not yet for long on real phones, and the newest translations still need a native reader.',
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
            'If the outcome can change, the player learns to retry instead of to think. ==Certainty made the game harder and fairer at once.==',
            'A solver is a design tool. It proves the score, writes the hints and finds boards I would not have drawn.',
            'Taking away timers, lives and the losing screen does not make a puzzle easier. It takes away the reasons to stop trying.',
            'One gold thing per screen settles most layout arguments.',
          ],
        },
      ],
    },
  ],
};

export default study;
