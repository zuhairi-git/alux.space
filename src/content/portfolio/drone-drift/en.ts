import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Drone Drift: Overcharge',
  subtitle: 'A vertical arcade shooter where your battery is the clock',
  appIcon: '/images/portfolio/drone-drift/icon.png',
  roles: ['Game Design', 'Product Design', 'Kotlin Multiplatform', 'Audio & VFX', 'Store Release'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Arcade shooter for phone, tablet and desktop' },
    { icon: 'schedule', label: 'Timeline', value: 'July – December 2026 · 199 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin 2.2, Compose Multiplatform 1.7, Canvas, AdMob' },
    { icon: 'devices', label: 'Platforms', value: 'Android (Google Play), Windows (Microsoft Store MSIX)' },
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
            'You pilot a drone up an energy corridor. The battery drains every second, so every pickup, every kill and every dodge is a decision about time. When the battery is empty, health starts draining instead, and the run is on borrowed time.',
            'The game has no engine underneath it. The simulation, the renderer, the sound and the store artwork are all written in Kotlin and drawn with Compose, from one codebase that ships to Android and the Microsoft Store.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '36', label: 'Levels in 2 worlds', source: 'measured' },
            { value: '7', label: 'Drones', source: 'measured' },
            { value: '12', label: 'Upgrades in 4 trees', source: 'measured' },
            { value: '7', label: 'Languages', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'loop',
      title: 'The Core Loop',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Energy is both the currency and the timer. Overcharge spends 50 energy for six seconds of invincible, double-damage flight; an EMP spends 10. Spending energy buys safety now at the cost of time later, and that trade is the whole game.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'hourglass_empty', title: 'Drain as pressure', text: 'The battery always drains. At zero, health drains at 8 per second until the run ends.' },
            { icon: 'bolt', title: 'Overcharge and EMP', text: 'Two abilities paid for in energy, so power always costs time.' },
            { icon: 'trending_up', title: 'Combo multiplier', text: 'Kill streaks of 3, 6 and 10 lift the score multiplier to ×2, ×3 and ×5.' },
            { icon: 'health_and_safety', title: 'Earned second chances', text: 'Each boss kill banks an extra life, up to three, which revives the drone at 60% health.' },
          ],
        },
        { type: 'heading', text: 'Threats' },
        {
          type: 'chips',
          items: [
            { icon: 'filter_center_focus', label: '8 enemy types, from scouts to the Heavy Core boss' },
            { icon: 'warning', label: '5 obstacles: walls, lasers, gates, crushers, bombs' },
            { icon: 'redeem', label: '6 pickups: energy, shield, damage, magnet, super missile' },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Some things in the sky are not targets. Every 20 to 40 seconds a flock of birds crosses the corridor in a loose V. A shot or a collision kills a bird and costs 5% of the hull; enemy fire never touches them. The flock asks the player to hold fire for a moment in the middle of a fight.',
          ],
        },
        {
          type: 'note',
          label: 'Controls',
          text: 'Drag to drift, tap to boost, hold two fingers to brake. On desktop, A/D or the arrow keys steer, W or Space boosts, S or Shift brakes. Gamepads are supported.',
        },
      ],
    },
    {
      key: 'progression',
      title: 'Progression & Difficulty',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The campaign has 30 free levels plus 6 in the Multiverse Rift world, and every third level is a boss level. Each level is a mission with one of six goals: survive, collect cells, kill, overcharge, defeat bosses or cover distance. Endless mode runs through four distance zones.',
            'Levels 1 to 9 are an on-ramp: enemy strength, spawn rate and drain rise in a straight line, and enemies fire at about half speed on level 1. After that, speed, spawn rate and drain step up every 30 seconds, with drain capped at 2.5× so a long run stays winnable.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'account_tree', title: 'Four upgrade trees', text: 'Battery, Combat, Mobility and Defense. Each level costs base × (level + 1).' },
            { icon: 'store', title: 'A shop with no real money', text: '7 drones, 2 art styles and 2 worlds, all bought with shards earned in play.' },
            { icon: 'source', title: 'Two separate economies', text: 'Missions and Endless keep their own wallets, upgrades and scores, so neither mode can be farmed to break the other.' },
            { icon: 'tune', title: 'Three difficulties', text: 'Moderate, Challenging and Impossible, with campaign progress tracked per difficulty.' },
          ],
        },
        { type: 'heading', text: 'Pilot Skills' },
        {
          type: 'prose',
          paragraphs: [
            'Every run feeds a pilot profile that rates six skills from 0 to 100: accuracy, evasion, collection, boss kills, endurance and care for the birds. The ratings use the last 10 runs, so they show current form rather than a lifetime average, and appear only after 3 runs.',
            'The profile names the strongest skills and the ones to work on, shows a trend for each, and sets a practice goal: a reachable target measured over the next 3 runs. The pilot picks one of 12 avatars, drawn and animated in code.',
          ],
        },
      ],
    },
    {
      key: 'screens',
      title: 'Screens',
      blocks: [
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/drone-drift/phone-2.jpg', alt: 'Home screen in the Doodle style: best score, the hand-drawn Goliath drone, a large Play button and the Hangar, Campaign, Shop and Settings tabs', caption: 'Home, Doodle style' },
            { src: '/images/portfolio/drone-drift/phone-1.jpg', alt: 'An Endless run in the Core Grid zone in the Pixel style: the drone fires up a river valley past a wall and parachuting health crates, with the day-to-night track on the right', caption: 'Endless run, Pixel style' },
            { src: '/images/portfolio/drone-drift/phone-3.jpg', alt: 'Campaign map of the Candy Trail, with the Ember Foundry boss level selected and its mission card: destroy 2 Heavy Core bosses', caption: 'Campaign' },
            { src: '/images/portfolio/drone-drift/phone-4.jpg', alt: 'Hangar with the Doodle-style Goliath drone, its power, energy and agility stats, the drone selection and the battery upgrade track', caption: 'Hangar, Doodle style' },
            { src: '/images/portfolio/drone-drift/phone-5.jpg', alt: 'Shop in the Pixel style, listing the Wasp, Goliath, Tempest and Aurora drones, with art styles and worlds tabs', caption: 'Shop, Pixel style' },
            { src: '/images/portfolio/drone-drift/phone-6.jpg', alt: 'A Multiverse Rift level in the Doodle style: the drone fights a helicopter on a ruled notebook page under a mission timer', caption: 'Multiverse Rift, Doodle style' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          items: [
            { src: '/images/portfolio/drone-drift/tablet-1.jpg', alt: 'Hangar on a tablet in the Pixel style, with the pixel-art Goliath drone beside the battery and combat upgrade tracks', caption: 'Hangar, Pixel style, tablet' },
            { src: '/images/portfolio/drone-drift/tablet-2.jpg', alt: 'Campaign on a tablet: the Candy Trail map climbing from Rustwing Yards to Ironclad Docks, with the Ember Foundry boss mission card beside it', caption: 'Campaign, tablet' },
          ],
        },
      ],
    },
    {
      key: 'craft',
      title: 'Feel & Craft',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Every vehicle is drawn once, as a blueprint in code, and rendered in two styles: Pixel, with hand-authored sprites on one pixel grid, and Doodle, ballpoint and felt-tip on a ruled notebook page whose lines boil like a flick-book. Earlier Classic and Paper styles were cut so the two that remain could go deeper. Drawings are rendered to bitmaps once and reused each frame.',
            'The land under the action was repainted as well: rivers, roads, woods and villages baked into one seamless tile per map, at a fixed hour from dawn to night. The rule for the ground is that it never competes with the fight: it stays in a narrow band of brightness, and full red, yellow and cyan are kept for shots, pickups and warnings. Players can swap the scenery for a plain grid, choose a Storybook or Lifelike look, and view the game through one of three universes, a colour grade and print screen over the whole picture.',
            'There are no audio files either. Sound effects and ambience are synthesized at runtime, with four sound themes and seven ambient beds from rain to thunderstorm. Explosions were rebuilt as layers of flash, fireball, shockwave, debris and smoke, and a boss kill gets a chained demolition with a golden glow.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'palette', label: '2 art styles from one blueprint' },
            { icon: 'mountain-sun', label: '2 scene looks, 3 universes, day and night' },
            { icon: 'headphones', label: '4 sound themes, 7 ambient beds' },
            { icon: 'smartphone', label: 'Screen shake and haptics' },
            { icon: 'translate', label: '7 languages, 347 strings each, Arabic right-to-left' },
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
            { icon: 'timer', title: 'Fixed-step simulation', text: 'A 10 ms simulation step driven by the display frame, so physics behave the same at any refresh rate.' },
            { icon: 'autorenew', title: 'Pooled entities', text: 'Enemies, shots, pickups, obstacles and particles are reused from pools rather than allocated mid-run.' },
            { icon: 'speed', title: 'Self-tuning quality', text: 'Auto quality drops detail after 2.5 s of low frame rate and restores it after 30 s of fast frames.' },
            { icon: 'image', title: 'Store art from game code', text: 'Gradle tasks render the store screenshots and launcher icon from the game’s own drawing code, so listings always match what ships.' },
          ],
        },
        {
          type: 'note',
          label: 'Shipping to the Microsoft Store',
          text: 'The Compose desktop build cannot produce a Store package, so a hand-written AppxManifest and a script wrap its output into an MSIX. The display name has to match the reserved Store title exactly, colon included, or validation fails.',
        },
        {
          type: 'metrics',
          items: [
            { value: '28.4k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '105', label: 'Source files', source: 'measured' },
            { value: '199', label: 'Commits', source: 'measured' },
            { value: '1.4.17', label: 'Current version', source: 'measured' },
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
            'One resource doing two jobs, timer and currency, creates more decisions than two separate resources would.',
            'Drawing art as code is slower at first and much faster later: both styles, store art and icons all come from one source.',
            'Fewer, deeper art styles beat more, thinner ones. Cutting two of four styles made room for the scenery and the universes.',
            'Separate economies per mode are cheaper than balancing one economy against two very different ways to play.',
            'Store packaging is part of the product. The MSIX wrapper and name rules took as much care as any feature.',
          ],
        },
      ],
    },
  ],
};

export default study;
