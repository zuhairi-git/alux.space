import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Cue ==Masters==',
  subtitle: 'Eight-ball, nine-ball and snooker: four worlds, one engine',
  appIcon: '/images/portfolio/cue-masters/icon.png',
  roles: ['Game Design', 'Product Design', 'Physics & Feel', 'Design Systems', 'Online Play', 'Accessibility'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Pool and snooker game for phone, tablet and TV' },
    { icon: 'schedule', label: 'Timeline', value: 'November – December 2026 · 109 commits' },
    { icon: 'build', label: 'Stack', value: 'TypeScript, Babylon.js 8, Canvas 2D, Vite, Tauri 2, Node WebSockets' },
    { icon: 'devices', label: 'Platforms', value: 'Android' },
  ],
  actions: {
    store: {
      label: 'Get it on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.cuemasters',
    },
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/f5yfKbPs6g4',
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
            'Cue Masters is a pool and snooker game that takes the table seriously and the player kindly. The balls behave like balls, the pockets have the right size, and ==nothing is sold for real money.==',
            'I began by studying the genre: what the popular cue games do well, and what their players complain about. The second list became rules for this one. Aim help is a setting and never for sale, there are no entry fees that drain your coins, and a lost match still moves something forward. The only equipment that changes play is two cues bought with coins you earn. They are 12% better at one thing each, and work only against the computer.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '3', label: 'Games: 8-ball, 9-ball, snooker', source: 'measured' },
            { value: '4', label: 'Worlds, each with its own career', source: 'measured' },
            { value: '10', label: 'Languages', source: 'measured' },
            { value: '408', label: 'Automated tests', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'worlds',
      title: 'Four Worlds, One Engine',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The four screens below show the same rack and the same shot. Only the room has changed. A world is a full identity, with its own colours, type, cloth, rails, opponents and cities, laid over one set of rules and one physics engine.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          ratio: '1/2',
          items: [
            { src: '/images/portfolio/cue-masters/world-grand-club.jpg', alt: 'An eight-ball shot in The Grand Club: green cloth, dark wood and brass on a red carpet', caption: 'The Grand Club' },
            { src: '/images/portfolio/cue-masters/world-toon-town.jpg', alt: 'The same shot in Toon Town: striped bright green cloth, orange rails and a blue cartoon sky', caption: 'Toon Town' },
            { src: '/images/portfolio/cue-masters/world-neon-arcade.jpg', alt: 'The same shot in Neon Arcade: muted teal cloth with soft glowing rails on deep blue', caption: 'Neon Arcade' },
            { src: '/images/portfolio/cue-masters/world-pro-arena.jpg', alt: 'The same shot in Pro Arena: tournament green cloth with steel pockets and red trim', caption: 'Pro Arena' },
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'explore', title: 'A career in every world', text: 'Five cities each, ten games to a city and a named champion at the end. Coins, equipment and stars stay in the world that earned them.' },
            { icon: 'contrast', title: 'Contrast is a test', text: 'Every pairing of text and surface, in every world and season, must pass WCAG AA or the build fails.' },
            { icon: 'visibility', title: 'Neon without the glare', text: 'Neon Arcade uses no pure black and no pure white, so a glowing room stays easy on the eyes.' },
            { icon: 'event', title: 'Seasons', text: 'Toon Town dresses up for a Spooky Season in October and a Winter Festival in December.' },
          ],
        },
      ],
    },
    {
      key: 'table',
      title: 'Getting the Table Right',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'A cue game is won or lost on whether a near miss feels fair. The pool pockets follow the official ratios: a corner is just over two balls wide, with its jaws cut at 142 degrees. The snooker table keeps the full championship size, 3,569 by 1,778 mm, so its pockets really are harder.',
            'Those ratios are held by tests, and so is how the pockets play. If a change makes a rattle drop or a clean pot bounce out, a test says so before a player does.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          ratio: '1/2',
          items: [
            { src: '/images/portfolio/cue-masters/snooker.jpg', alt: 'A snooker frame in Pro Arena, with the reds spread and a pot lined up to the corner', caption: 'Snooker' },
            { src: '/images/portfolio/cue-masters/nine-ball.jpg', alt: 'Nine-ball in Neon Arcade with the crystal ball spell showing where every ball will roll', caption: 'Nine-ball' },
            { src: '/images/portfolio/cue-masters/magic.jpg', alt: 'The magic menu in The Grand Club: Magic aim, Crystal ball and Magnet, each costing one spark', caption: 'Magic' },
            { src: '/images/portfolio/cue-masters/career.jpg', alt: 'The career in The Grand Club, with Helsinki and Stockholm completed', caption: 'Career' },
          ],
        },
        {
          type: 'note',
          label: 'Help that is not cheating',
          text: 'Magic offers three spells for friendly games: line up the best pot, see where every ball will roll, or let the pockets pull. Each costs a spark, and potting a ball without magic earns one back. Online games and challenges are played without it.',
        },
      ],
    },
    {
      key: 'modes',
      title: 'Ways to Play',
      blocks: [
        {
          type: 'features',
          items: [
            { icon: 'swords', title: 'Showdown', text: 'Five duels per world against a champion. Both sides have health, every pot is a hit, and good shots fill the energy for a power such as Thunder.' },
            { icon: 'target', title: 'Challenges', text: 'Set shots and timed racks in three tiers, from a simple cut to a six-ball clearance against the clock.' },
            { icon: 'bolt', title: 'Pocket Rush', text: 'A solo score chase with three lives, where each pocket carries a multiplier that keeps moving.' },
            { icon: 'calendar_today', title: 'Daily Table', text: 'One shot a day, the same for everyone, that gets harder through the week.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          ratio: '1/2',
          items: [
            { src: '/images/portfolio/cue-masters/showdown.jpg', alt: 'The Showdown list in Pro Arena: Tom Hargreaves of Sheffield, Rico Dela Cruz of Manila and Khalid Al-Mansoori of Doha, with their health and favourite powers', caption: 'Showdown rivals' },
            { src: '/images/portfolio/cue-masters/duel.jpg', alt: 'A Showdown duel in Toon Town on orange cloth, with health bars on top and three power keys at the side', caption: 'Showdown duel' },
            { src: '/images/portfolio/cue-masters/pocket-rush.jpg', alt: 'Pocket Rush in Toon Town, with a multiplier from ×1 to ×5 on each pocket and a score of 1,840', caption: 'Pocket Rush' },
            { src: '/images/portfolio/cue-masters/challenges.jpg', alt: 'The challenge list in Neon Arcade, with diagrams of each shot and 17 of 39 stars earned', caption: 'Challenges' },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Habits are encouraged without pressure. Weekly goals have no countdown, a missed day is covered by a piece of chalk you earned earlier, and after two losses the game quietly offers to ease up.',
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
            { icon: 'layers', title: 'Two ways to see one table', text: 'Play happens on a crisp 2D canvas, with 3D views in Babylon.js. Both draw the same physics.' },
            { icon: 'groups', title: 'Online by QR code', text: 'Show a code, and a friend’s camera opens the match. The server checks every input, runs a 30-second shot clock and holds a seat for up to ten minutes after a dropped connection.' },
            { icon: 'smart_toy', title: 'Nobody waits long', text: 'If no one else is in a city’s queue, a house bot takes the seat after a few seconds. Bots play on the same ladder as people.' },
            { icon: 'tv', title: 'Phone, tablet and TV', text: 'Portrait for one thumb and landscape for two, and turning the phone never loses a shot. TV mode plays with a remote.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/cue-masters/tablet-snooker.jpg', alt: 'Snooker in Pro Arena on a tablet, with the controls moved to both sides of the table', caption: 'Snooker, tablet' },
            { src: '/images/portfolio/cue-masters/tablet-career.jpg', alt: 'The Grand Club career on a tablet: Helsinki, Stockholm and Copenhagen open, two cities locked', caption: 'Career, tablet' },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '27.9k', label: 'Lines of code', source: 'measured' },
            { value: '408', label: 'Automated tests', source: 'measured' },
            { value: '109', label: 'Commits', source: 'measured' },
            { value: '0.1.15', label: 'Current version', source: 'measured' },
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
            'The complaints about a genre are a better brief than its best features.',
            'Real proportions settle arguments. When the pockets follow the official ratios, a hard shot is hard for a reason a player can accept.',
            'A theme is only finished when a test can fail it. Contrast and missing translations were easy to overlook by eye across four worlds.',
            'Kind design is ==mostly leaving things out==: no countdowns, no paid aim, no streak that breaks in a day.',
          ],
        },
      ],
    },
  ],
};

export default study;
