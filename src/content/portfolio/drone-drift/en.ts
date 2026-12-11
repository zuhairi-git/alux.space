import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Drone Drift: Overcharge',
  subtitle: 'A vertical arcade shooter where your battery is the clock',
  appIcon: '/images/portfolio/drone-drift/icon.png',
  roles: ['Game Design', 'Product Design', 'Kotlin Multiplatform', 'Audio & VFX', 'Store Release'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Arcade shooter for phone, tablet and desktop' },
    { icon: 'schedule', label: 'Timeline', value: 'July – December 2026 · 190 commits' },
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
            { value: '8', label: 'Drones', source: 'measured' },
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
            { icon: 'filter_center_focus', label: '9 enemy types, from scouts to the Heavy Core boss' },
            { icon: 'warning', label: '7 obstacles: walls, lasers, gates, blades, crushers, bombs, boost pads' },
            { icon: 'redeem', label: '6 pickups: energy, shield, damage, magnet, super missile' },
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
            { icon: 'store', title: 'A shop with no real money', text: '8 drones, 3 art styles and 2 worlds, all bought with shards earned in play.' },
            { icon: 'source', title: 'Two separate economies', text: 'Missions and Endless keep their own wallets, upgrades and scores, so neither mode can be farmed to break the other.' },
            { icon: 'tune', title: 'Three difficulties', text: 'Moderate, Challenging and Impossible, with campaign progress tracked per difficulty.' },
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
            { src: '/images/portfolio/drone-drift/phone-2.jpg', alt: 'Home screen in the Paper style, with the Goliath drone on its pad, campaign progress and the Start Missions, Endless Deploy and Hangar buttons', caption: 'Home, Paper style' },
            { src: '/images/portfolio/drone-drift/phone-1.jpg', alt: 'An Endless run in the Core Grid zone in the Pixel style: the drone fires up a winding corridor past energy and health balloons and a tank', caption: 'Endless run, Pixel style' },
            { src: '/images/portfolio/drone-drift/phone-3.jpg', alt: 'Campaign map of the Candy Trail in the Pixel style, with the Ember Foundry boss level selected', caption: 'Campaign, Pixel style' },
            { src: '/images/portfolio/drone-drift/phone-4.jpg', alt: 'Hangar in the Paper style, with the Goliath drone, its stats, drone selection and the battery upgrade track', caption: 'Hangar, Paper style' },
            { src: '/images/portfolio/drone-drift/phone-5.jpg', alt: 'Shop in the Pixel style, listing the Vanguard, Wasp, Goliath and Tempest drones, with art styles and worlds tabs', caption: 'Shop, Pixel style' },
            { src: '/images/portfolio/drone-drift/phone-6.jpg', alt: 'A Multiverse Rift level in the Paper style: web hazards, glitch panels, a portal and a mission timer', caption: 'Multiverse Rift, Paper style' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          items: [
            { src: '/images/portfolio/drone-drift/tablet-1.jpg', alt: 'An Endless run on a tablet in the Paper style: the drone climbs a winding river past paper clouds, balloons and tanks', caption: 'Endless run, Paper style, tablet' },
            { src: '/images/portfolio/drone-drift/tablet-2.jpg', alt: 'Hangar on a tablet in the Pixel style, with the pixel-art Goliath drone on its pad beside the battery and combat upgrade tracks', caption: 'Hangar, Pixel style, tablet' },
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
            'Every vehicle is drawn once, as a blueprint in code, and rendered in three styles: Classic, Paper and Pixel. That replaced a folder of sprite files and means a new drone gets all three looks for free. Drawings are rendered to bitmaps once and reused each frame.',
            'There are no audio files either. Sound effects and ambience are synthesized at runtime, with four sound themes and seven ambient beds from rain to thunderstorm. Explosions were rebuilt as layers of flash, fireball, shockwave, debris and smoke, and a boss kill gets a chained demolition with a golden glow.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'palette', label: '3 art styles from one blueprint' },
            { icon: 'headphones', label: '4 sound themes, 7 ambient beds' },
            { icon: 'smartphone', label: 'Screen shake and haptics' },
            { icon: 'translate', label: '7 languages, 282 strings each, Arabic right-to-left' },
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
            { value: '21.4k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '68', label: 'Source files', source: 'measured' },
            { value: '190', label: 'Commits', source: 'measured' },
            { value: '1.4.15', label: 'Current version', source: 'measured' },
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
            'Drawing art as code is slower at first and much faster later: three styles, store art and icons all come from one source.',
            'Separate economies per mode are cheaper than balancing one economy against two very different ways to play.',
            'Store packaging is part of the product. The MSIX wrapper and name rules took as much care as any feature.',
          ],
        },
      ],
    },
  ],
};

export default study;
