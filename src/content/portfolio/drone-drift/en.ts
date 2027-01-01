import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Drone Drift: ==Overcharge==',
  subtitle: 'Three games in one app: a shooter where the battery is the clock, a war over toy islands, and a dive into caverns',
  appIcon: '/images/portfolio/drone-drift/icon.png',
  roles: ['Game Design', 'Product Design', 'Kotlin Multiplatform', 'Art Direction', 'Audio & VFX', 'Store Release'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Arcade shooter, real-time strategy and cave flying for phone and tablet' },
    { icon: 'schedule', label: 'Timeline', value: 'July – December 2026 · 244 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin 2.2, Compose Multiplatform 1.7, Canvas, Blender' },
    { icon: 'devices', label: 'Platforms', value: 'Android' },
  ],
  actions: {
    store: {
      label: 'Get it on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.dronedrift',
    },
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/RGPTk7ndoLU',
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
            'The app opens on a choice of three games. In Drone Drift you fly a drone up the screen while its battery drains, so ==every pickup, kill and dodge is a decision about time.== In Drone Dominion you take small toy islands base by base, sending tanks, hovercraft and drones against one to three rivals. In Drone Dungeon you dive into a cavern, find its core and bring it back out.',
            'There is no game engine underneath. The simulations, the renderer and the sound are written in Kotlin and drawn with Compose, and the game ships on Google Play.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '3', label: 'Games in one app', source: 'measured' },
            { value: '36', label: 'Drift campaign levels', source: 'measured' },
            { value: '100', label: 'Dominion battlefields', source: 'measured' },
            { value: '24', label: 'Dungeon caverns', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'loop',
      title: 'Drone Drift: the Core Loop',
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
        { type: 'heading', text: 'Land, sea and coast' },
        {
          type: 'prose',
          paragraphs: [
            'An endless run is now flown in a theatre the player picks: over land, over open sea, along a coast that alternates the two, or through the Multiverse Rift. What is below decides what can attack. Gunboats and warships need water, submarines slip under it and back up, and jets come from anywhere.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'filter_center_focus', label: '13 enemy types across air, land and sea' },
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
      key: 'dominion',
      title: 'Drone Dominion: the Second Game',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Dominion is a different pace on the same shelf. Each battlefield is a small island of hexes with bases on it. You drag from a base you hold to one you want, and a column sets off. Nobody surrenders: a rival is out only when it has no base and no column left.',
            'The map decides which unit can make the trip. Tanks need land or a bridge, hovercraft cross both water and land, and drones fly in a straight line but only so far. Most of the thinking is about which route is open and who is watching it.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'map', title: '100 battlefields', text: 'Five chapters of 20, each island with its own shape, and a challenge that opens once it is won.' },
            { icon: 'smart_toy', title: 'Rivals with a character', text: 'The Warden, the Corsair and the Striker each favour a different way to fight, on three difficulties.' },
            { icon: 'home', title: 'Five kinds of base', text: 'Headquarters, Tank Works, Port, Drone Pad and Gun Tower. What a base builds is why it is worth taking.' },
            { icon: 'military_tech', title: '16 unit cards', text: 'Tanks, hovercraft, fleet drones and three rare units, each raised from level 1 to 5.' },
          ],
        },
        {
          type: 'note',
          label: 'The heavy option',
          text: 'Missile and drone strikes recharge during a battle. The atomic and hydrogen bombs do not: they flatten everything in their zone, your own bases included, so the game first counts the bases you would lose and asks again.',
        },
      ],
    },
    {
      key: 'dungeon',
      title: 'Drone Dungeon: the Third Game',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Dungeon takes the same drones and gives them weight. The drone flies nose first through a cavern, under gravity, and has only two moves: turn and thrust. Find the core, take it, and bring it back to the lift. ==The way in is half the level; the way out is the other half==, and in some caverns the water starts to rise once the core is aboard.',
            'Each cavern has three stars: get out with the core, get out within the set time, and find all three shards. A pad charges the battery and is the place where the one restart begins, but it does not mend the hull.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'layers', title: '24 caverns, four depths', text: 'The Quarry, the Waterworks, the Foundry and the Hollow, six caverns each. Winning one opens the next two.' },
            { icon: 'warning', title: 'Every hazard has a tell', text: 'A crusher shakes before it falls, and a turret’s line turns bright before it fires. Reading them matters more than speed.' },
            { icon: 'jet-fighter', title: 'One trait per drone', text: 'Goliath opens cracked rock with one pulse, Tempest dashes, Aurora recharges while it glides, and machines notice Spectre only from close by.' },
            { icon: 'smartphone', title: 'Two ways to steer', text: 'Pull anywhere with one thumb and the nose follows, or use keys to turn and thrust. A keyboard and a gamepad work too.' },
          ],
        },
        {
          type: 'note',
          label: 'A level playing field',
          text: 'The hangar’s upgrades do not count in the caverns, and every one of them can be won with Wasp, the drone each player starts with.',
        },
      ],
    },
    {
      key: 'progression',
      title: 'Progression & Economy',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The Drift campaign has 30 levels plus 6 in the Multiverse Rift, and every third level is a boss level. Each level is a mission with one of six goals: survive, collect cells, kill, overcharge, defeat bosses or cover distance. Endless mode runs through four distance zones.',
            'Levels 1 to 9 are an on-ramp: enemy strength, spawn rate and drain rise in a straight line, and enemies fire at about half speed on level 1. After that, speed, spawn rate and drain step up every 30 seconds, with drain capped at 2.5× so a long run stays winnable.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'account_tree', title: 'Four upgrade trees', text: 'Battery, Combat, Mobility and Defense, with 12 upgrades for 7 drones.' },
            { icon: 'source', title: 'Separate economies', text: 'Missions and Endless keep their own wallets, upgrades and scores, so neither mode can be farmed to break the other.' },
            { icon: 'tune', title: 'Three difficulties', text: 'Moderate, Challenging and Impossible, with campaign progress tracked per difficulty.' },
            { icon: 'store', title: 'What costs real money', text: 'On Android, packs of Parts and shards are optional, since both are also earned in play. The two bombs are only sold.' },
          ],
        },
        { type: 'heading', text: 'Pilot Skills' },
        {
          type: 'prose',
          paragraphs: [
            'Every run feeds a pilot profile that rates six skills from 0 to 100: accuracy, evasion, collection, boss kills, endurance and care for the birds. The ratings use the last 10 runs, so they show current form rather than a lifetime average, and appear only after 3 runs.',
            'The profile names the strongest skills and the ones to work on, shows a trend for each, and sets a practice goal: a reachable target measured over the next 3 runs. Signing in with Google Play Games is optional and adds a cloud save.',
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
            { src: '/images/portfolio/drone-drift/03-home.jpg', alt: 'Drone Drift home screen: the toy Goliath drone on a wooden deck with Campaign, Shop, Styles, Theatres and Hangar signs and a large Play button', caption: 'Home' },
            { src: '/images/portfolio/drone-drift/01-coast-run.jpg', alt: 'An endless run along a coast in the Toys style: the green drone fires at a tank and a helicopter on land, and at warships, a submarine and a jet over the water', caption: 'Coast run' },
            { src: '/images/portfolio/drone-drift/02-dominion-battle.jpg', alt: 'A Drone Dominion battle: columns of toy tanks and drones move between bases on hex islands joined by bridges', caption: 'Dominion battle' },
            { src: '/images/portfolio/drone-drift/05-dungeon-dive.jpg', alt: 'A Drone Dungeon dive: the yellow and black Wasp fires into a dark cavern beside a blue shard, with a mine behind it and the glowing core under the water below', caption: 'Dungeon dive' },
            { src: '/images/portfolio/drone-drift/07-battlefields.jpg', alt: 'The Dominion battlefield map with the island Toll Gate, battle 27, selected in the Narrow Seas chapter', caption: 'Battlefields' },
            { src: '/images/portfolio/drone-drift/08-caverns.jpg', alt: 'The Dungeon cavern map with Patrol, cavern 9, selected in The Waterworks, beside its map and its three stars', caption: 'Caverns' },
            { src: '/images/portfolio/drone-drift/04-bomb-warning.jpg', alt: 'A warning before a hydrogen bomb is used: it would destroy five rival bases, one free base and three of the player’s own', caption: 'Bomb warning' },
            { src: '/images/portfolio/drone-drift/06-styles.jpg', alt: 'Art style picker showing the same drone in the Toys, Pixel Art and Doodle styles', caption: 'Art styles' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          ratio: '16/10',
          items: [
            { src: '/images/portfolio/drone-drift/tablet-coast-run.jpg', alt: 'A coast run on a tablet in the Toys style, with the drone over the shoreline', caption: 'Coast run, tablet' },
            { src: '/images/portfolio/drone-drift/tablet-dominion.jpg', alt: 'A Dominion battle on a tablet, with the whole island group in view', caption: 'Dominion, tablet' },
            { src: '/images/portfolio/drone-drift/tablet-bomb-blast.jpg', alt: 'The moment after an atomic bomb in Dominion, on a tablet: a mushroom cloud over burnt hexes, and the message The Warden has fallen', caption: 'After the bomb, tablet' },
            { src: '/images/portfolio/drone-drift/tablet-dungeon.jpg', alt: 'A Drone Dungeon dive on a tablet: the drone dives towards an explosion over the water, with a scout and a mine behind it and the glowing core below', caption: 'Dungeon, tablet' },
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
            'For most of the project every vehicle was drawn once, as a blueprint in code, and rendered in two styles: Pixel, on one pixel grid, and Doodle, ballpoint on a ruled notebook page. Both are still there. The new default, Toys, is made differently: chunky vehicles modelled in Blender by scripts and shipped as pictures, with the light and weight of a moulded toy.',
            'The menus followed the same idea, with painted metal and wooden signs. The rule for the ground did not change: it never competes with the fight. It stays in a narrow band of brightness, and full red, yellow and cyan are kept for shots, pickups and warnings.',
            'There are no audio files. Sound effects and ambience are synthesized at runtime, with four sound themes and seven ambient beds from rain to thunderstorm.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'palette', label: '3 art styles: Toys, Pixel Art, Doodle' },
            { icon: 'mountain-sun', label: '2 scene looks, 3 universes, day and night' },
            { icon: 'headphones', label: '4 sound themes, 7 ambient beds' },
            { icon: 'photo_size_select_large', label: 'Interface and game elements in 4 sizes' },
            { icon: 'translate', label: '7 languages, 748 strings each, Arabic right-to-left' },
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
            { icon: 'science', title: 'Battles that play themselves', text: 'Dominion’s engine is deterministic. A headless run fights every map with 20 seeds and fails if too many battles stall or the autopilot wins too few.' },
            { icon: 'explore', title: 'Caverns that fly themselves', text: 'An autopilot flies every cavern with every hangar drone and both ways to steer, then suggests the time for the second star. What can be hit and what is painted come from the same shape.' },
            { icon: 'route', title: 'Maps checked by machine', text: 'Every route on every island is verified, and colour-vision sheets fail if two sides look too alike.' },
            { icon: 'speed', title: 'Self-tuning quality', text: 'Auto quality drops detail after 2.5 s of low frame rate and restores it after 30 s of fast frames.' },
          ],
        },
        {
          type: 'note',
          label: 'Packaging for the Microsoft Store',
          text: 'The Compose desktop build cannot produce a Store package, so a hand-written AppxManifest and a script wrap its output into an MSIX. The display name has to match the reserved Store title exactly, colon included, or validation fails.',
        },
        {
          type: 'metrics',
          items: [
            { value: '72.8k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '226', label: 'Source files', source: 'measured' },
            { value: '244', label: 'Commits', source: 'measured' },
            { value: '1.4.51', label: 'Current version', source: 'measured' },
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
            '==One resource doing two jobs==, timer and currency, creates more decisions than two separate resources would.',
            'More games inside one app only work if each keeps its own pace. They share a look and a shelf, not a rulebook.',
            'Drawing in code was right for flat styles and wrong for toys. The method should follow the look, not the other way round.',
            'A hundred maps cannot be balanced by hand. Let the game play itself, and make a stalled battle a failed check.',
            'Store packaging is part of the product. The MSIX wrapper and name rules took as much care as any feature.',
          ],
        },
      ],
    },
  ],
};

export default study;
