import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Sugar ==Break==',
  subtitle: 'Four sweet games, one purse and two complete looks',
  appIcon: '/images/portfolio/sugar-break/icon.png',
  roles: ['Game Design', 'Level Generation', 'Art Direction', 'Kotlin Multiplatform', 'Store Release'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Casual game collection' },
    { icon: 'schedule', label: 'Timeline', value: 'August – December 2026 · 73 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin 2.2, Compose Multiplatform 1.7, Canvas, Kotlin/Wasm' },
    { icon: 'devices', label: 'Platforms', value: 'Android' },
  ],
  actions: {
    store: {
      label: 'Get it on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.sugarbreak',
    },
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/rhq7aIcoZdg',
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
            'Sugar Break began as one game about breaking a wall of sweets. It is now a box of four, each with its own levels, story and trophies. What they share is ==the sugar you earn and the hands you play with.==',
            'The aim is a game anyone in the family can open and understand. An earlier version asked each player to choose between Kids, Teens and Adults. I built it, tried it and took it out: one look that suits everyone turned out to be the better design.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '4', label: 'Games in one app', source: 'measured' },
            { value: '2', label: 'Complete looks', source: 'measured' },
            { value: '48', label: 'Trophies', source: 'measured' },
            { value: '302', label: 'Automated tests', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'games',
      title: 'Four Games',
      blocks: [
        {
          type: 'features',
          items: [
            { icon: 'candy', title: 'Sugar Break', text: 'Aim, rebound and smash a wall of treats that keeps marching down. Boss cakes close a chapter.' },
            { icon: 'grid_view', title: 'Sugar Pop', text: 'Swap and match to fill orders. Bigger matches make rockets and bombs.' },
            { icon: 'arrow_upward', title: 'Sugar Rise', text: 'Bounce up through the clouds to relight the Moon Bakery, with syrup rising below.' },
            { icon: 'target', title: 'Sugar Fling', text: 'A slingshot and eight candies with a trick each, against towers of wafer, chocolate, jelly and sugar glass.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/sugar-break/sugar-break.jpg', alt: 'Sugar Break: candies, ice creams and gummy bears with numbers on them, breaking above the paddle', caption: 'Sugar Break' },
            { src: '/images/portfolio/sugar-break/sugar-pop.jpg', alt: 'Sugar Pop: a cross-shaped board of sweets and fruit, with orders above and four boosters below', caption: 'Sugar Pop' },
            { src: '/images/portfolio/sugar-break/sugar-rise.jpg', alt: 'Sugar Rise: a small bear bounces between clouds and biscuits at 360 of 512 metres, on a chain of ten', caption: 'Sugar Rise' },
            { src: '/images/portfolio/sugar-break/sugar-fling.jpg', alt: 'Sugar Fling: a candy explodes under a floating tower guarded by green Nibblers', caption: 'Sugar Fling' },
          ],
        },
        {
          type: 'note',
          label: 'Rhythm',
          text: 'Chapters are six levels long and move between sweet and sour. Sour levels are harder and pay double, so a player who is tired knows what is coming and one who is not has something to reach for.',
        },
      ],
    },
    {
      key: 'looks',
      title: 'Two Universes',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'On the way in you pick what the world is made of. Sugar Glass is glossy and bright, drawn as vectors. Toybox turns the same games into chunky toys on a shelf. Levels, stars and sugar are the same in both, and you can change your mind at any time.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/sugar-break/universe.jpg', alt: 'The universe picker showing Sugar Glass: an orange bear with sunglasses among sweets and two grinning Nibblers', caption: 'Pick a universe' },
            { src: '/images/portfolio/sugar-break/fling-toybox.jpg', alt: 'Sugar Fling in the Toybox look: toy blocks, a toy slingshot and a chocolate tower on a pink background', caption: 'Sugar Fling, Toybox' },
            { src: '/images/portfolio/sugar-break/prize-machine.jpg', alt: 'The prize machine: a gumball machine paying out sugar, an extra shot and a new King figure', caption: 'Prize machine' },
            { src: '/images/portfolio/sugar-break/profile.jpg', alt: 'My Profile: stars, trophies and sugar on top, then progress in each of the four games and a prize shelf', caption: 'Profile' },
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'redeem', label: '24 figures to collect' },
            { icon: 'auto_stories', label: 'A story for each game' },
            { icon: 'headphones', label: 'Sounds stored as recipes, not recordings' },
            { icon: 'payments', label: 'No in-app purchases' },
          ],
        },
      ],
    },
    {
      key: 'levels',
      title: 'Levels You Can Trust',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Levels are generated, which is easy to do and hard to do well. A platform one step too far makes a level impossible, and the player blames themselves. So the generator for Sugar Rise lays a safe route first, in which no step asks for more than 55% of what a jump can do, and only then decorates around it.',
            'Then a bot plays. It is made to be no better than a careful beginner: it takes the obvious route and dodges only what it can see coming. If it can climb every sky, so can a child.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'route', title: 'Always a way through', text: 'A path is guaranteed while the level is being built, not hoped for afterwards.' },
            { icon: 'smart_toy', title: 'Bots with a wobble', text: 'The one for Sugar Fling aims at the nearest target, lets go a little unsteadily and never plans two shots ahead.' },
            { icon: 'folder', title: 'Saves that travel', text: 'Progress survived the move from one game to four, and Google Play Games can keep an optional copy.' },
            { icon: 'ads_click', title: 'Ads that wait', text: 'None in the first few levels of a session, then at most every third, and never within two minutes of the last.' },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '51.1k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '8.4k', label: 'Lines of tests', source: 'measured' },
            { value: '189', label: 'Source files', source: 'measured' },
            { value: '1.9.24', label: 'Current version', source: 'measured' },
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
            '==Asking people who they are before they play is a cost.== A look that suits everyone removed the question.',
            'Sharing the purse but not the progress lets a player try a new game without losing their place in the old one.',
            'A test player should be a little bad at the game. Perfect bots approve levels that people cannot finish.',
            'Naming the hard levels in advance is kinder than making them easier.',
          ],
        },
      ],
    },
  ],
};

export default study;
