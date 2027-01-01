import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==WarVerse==',
  subtitle: 'Five battles, three worlds, one set of rules',
  appIcon: '/images/portfolio/warverse/icon.png',
  roles: ['Game Design', 'Interaction Design', '3D in Code', 'Simulation Design', 'Art Direction'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'War games prototype in real-time 3D' },
    { icon: 'schedule', label: 'Timeline', value: 'December 2026 · 26 commits' },
    { icon: 'build', label: 'Stack', value: 'TypeScript, three.js (WebGL 2), Vite, Electron, Capacitor' },
    { icon: 'devices', label: 'Platforms', value: 'Android, in beta' },
  ],
  actions: {
    store: {
      label: 'Get the beta on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.warverse',
    },
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/rkO1hLQbW68',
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
            'First choose how you want to fight, then choose the world to fight in. WarVerse has five kinds of battle and three worlds, and ==every battle can be played in every world==, with a mouse or with a thumb.',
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
            { src: '/images/portfolio/warverse/terra-future-battle.jpg', alt: 'Strategic battle in the Future Era: robots and tanks trade fire around an ore field while a heavy bomber passes over, beside a base of dark steel and blue light', caption: 'Strategic: a Future Era battle' },
            { src: '/images/portfolio/warverse/terra-base.jpg', alt: 'Strategic battle: a blue base with a headquarters, refinery, war factory and airfield beside an ore field, and the build menu on the right', caption: 'Strategic: a working base' },
            { src: '/images/portfolio/warverse/terra-nuclear-strike.jpg', alt: 'Strategic battle: a nuclear blast and its shock ring over the headquarters of an enemy base by the coast', caption: 'Strategic: a nuclear strike' },
            { src: '/images/portfolio/warverse/terra-fleet.jpg', alt: 'Strategic battle: two burning warships close on each other in open water, with a helicopter and a bomber overhead', caption: 'Strategic: fleets meet' },
            { src: '/images/portfolio/warverse/terra-future-era.jpg', alt: 'Strategic battle: the base rebuilt in dark steel and glass after the headquarters reaches level 5', caption: 'Strategic: the Future Era' },
            { src: '/images/portfolio/warverse/air-stealth-fighter.jpg', alt: 'Air battle: an F-22 stealth fighter banks over a coastal city as an enemy fighter explodes ahead', caption: 'Air: an F-22 meets the fighters' },
            { src: '/images/portfolio/warverse/terra-mountain-chase.jpg', alt: 'Air battle: the jet banks hard over a forested mountain range with a lock on the enemy ace', caption: 'Air: chasing the ace' },
            { src: '/images/portfolio/warverse/terra-low-strike.jpg', alt: 'Air battle: the jet skims a pine forest 50 metres up while a ground missile leaves its wing', caption: 'Air: under the radar' },
            { src: '/images/portfolio/warverse/terra-boarding.jpg', alt: 'Zombie air battle: the pilot climbs a ladder into a ground-attack plane with shark teeth painted on its nose', caption: 'Zombie air: climbing in' },
            { src: '/images/portfolio/warverse/terra-thunderstorm.jpg', alt: 'Air battle: an F-22 flies low over a city while lightning from a superstorm strikes the towers beside it', caption: 'Air: under the superstorm' },
            { src: '/images/portfolio/warverse/zombie-city.jpg', alt: 'Zombie air battle: a ground-attack plane flies low between ruined apartment blocks as a hive explodes ahead', caption: 'Zombie air: over the old town' },
            { src: '/images/portfolio/warverse/zombie-tank.jpg', alt: 'Zombie battle on the ground: a main battle tank fires down a ruined street at a crowd of the infected', caption: 'Zombie: a tank in the old town' },
            { src: '/images/portfolio/warverse/terra-space-plane.jpg', alt: 'The space plane Apogee parked on the runway with its canopy open: gold on top, black below, with two fins', caption: 'Apogee, the space plane' },
            { src: '/images/portfolio/warverse/terra-leaving-the-air.jpg', alt: 'Apogee climbs on its engines, with the curve of the Earth below and stars above', caption: 'Apogee: leaving the air' },
            { src: '/images/portfolio/warverse/terra-in-space.jpg', alt: 'Zombie air battle seen from the player’s view: Apogee 100 kilometres up with four engine flames, over the edge of the Earth', caption: 'Apogee: 100 kilometres up' },
            { src: '/images/portfolio/warverse/terra-coming-home.jpg', alt: 'Apogee dives back into the air with its nose, belly and wing edges glowing red', caption: 'Apogee: coming home' },
            { src: '/images/portfolio/warverse/terra-nuclear-carrier.jpg', alt: 'Sea battle: the player’s nuclear aircraft carrier under way at full speed, with jets and a helicopter lined up along its deck', caption: 'Sea: a carrier at full speed' },
            { src: '/images/portfolio/warverse/terra-storm-at-sea.jpg', alt: 'Sea battle: a missile cruiser fires on a frigate as lightning and heavy rain close in behind it', caption: 'Sea: a superstorm closes in' },
            { src: '/images/portfolio/warverse/terra-frigate-down.jpg', alt: 'Sea battle: an enemy frigate burns and breaks up, with the words Zadar is going down', caption: 'Sea: a frigate goes down' },
            { src: '/images/portfolio/warverse/terra-seawolf-submarine.jpg', alt: 'Submarine battle: a nuclear attack submarine 34 metres down with three torpedoes running ahead of its bow, and a landing ship 1.1 kilometres away', caption: 'Submarine: firing on a landing ship' },
            { src: '/images/portfolio/warverse/terra-torpedo-away.jpg', alt: 'Submarine battle: a torpedo leaves the bow of a nuclear attack submarine above a dark sea bed', caption: 'Submarine: torpedo away' },
            { src: '/images/portfolio/warverse/terra-periscope.jpg', alt: 'Submarine battle: a freighter burns in the crosshairs of the periscope, with hills behind it', caption: 'Submarine: through the periscope' },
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
      key: 'fleet',
      title: 'Eight Aircraft to Win',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Both flying battles share a hangar, and eight real aircraft wait in it. ==None of them is for sale.== Each one opens after a number of wins, from the F-16 after the first to the B-2 after the twelfth. The AC-130, with its guns on the left side, flies only against the infected.',
            'They are built from published figures: true length, wing span and weight, and the fuel the real tanks hold. That is what sets them apart. An F-16 turns quickly and runs dry quickly. A B-52 turns like a ship, so you plan the run early.',
            'Size was the hard part. A B-52 is more than three times as wide as the first plane, so the camera measures the aircraft and moves back or turns until all of it is in the picture.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          items: [
            { src: '/images/portfolio/warverse/plane-f16.jpg', alt: 'A grey F-16 with a missile on each wingtip, among golden clouds', caption: 'F-16 light fighter: 1 win' },
            { src: '/images/portfolio/warverse/plane-f15e.jpg', alt: 'A dark F-15E with two tail fins and its crew of two, over a coast at dusk', caption: 'F-15E strike fighter: 2 wins' },
            { src: '/images/portfolio/warverse/plane-b52.jpg', alt: 'A B-52 with eight engines under its long wings, trailing vapour above the clouds', caption: 'B-52 heavy bomber: 3 wins' },
            { src: '/images/portfolio/warverse/plane-ac130.jpg', alt: 'A black AC-130 with four propellers, circling over fields and hills', caption: 'AC-130 gunship: 4 wins' },
            { src: '/images/portfolio/warverse/plane-f22.jpg', alt: 'A dark F-22 with angled tail fins, high above the clouds', caption: 'F-22 stealth fighter: 6 wins' },
            { src: '/images/portfolio/warverse/plane-b1.jpg', alt: 'A B-1B with its wings spread, passing over farmland and an airfield', caption: 'B-1B fast bomber: 8 wins' },
            { src: '/images/portfolio/warverse/plane-sr71.jpg', alt: 'A black SR-71 with an engine in each wing, above the clouds under a deep blue sky', caption: 'SR-71, high and fast: 10 wins' },
            { src: '/images/portfolio/warverse/plane-b2.jpg', alt: 'A B-2 flying wing, without a tail, above bright clouds', caption: 'B-2 stealth bomber: 12 wins' },
          ],
        },
      ],
    },
    {
      key: 'heroes',
      title: 'Five Heroes',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The zombie air battle has a cast. Five friends hold the airfields of an infected coast, and you choose who flies.',
            'The other four crew the airstrips, talk to you on the radio, and come out to stand beside the aircraft when the last hive has burned.',
            'These pictures were staged inside the game, with its own models and light, on Terra Front’s home airfield.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          items: [
            { src: '/images/portfolio/warverse/heroes-poster.jpg', alt: 'WarVerse poster: Wes Tanaka, Priya Shah, Dana Ruiz, Marcus Bell and Jo Kowalski walk away from a burning airfield, with the line Five friends hold what is left', caption: 'The poster', wide: true },
            { src: '/images/portfolio/warverse/hero-dana.jpg', alt: 'Dana Ruiz in an orange shirt, standing in front of a ground-attack plane with a painted shark mouth', caption: 'Dana Ruiz, always the driver' },
            { src: '/images/portfolio/warverse/hero-marcus.jpg', alt: 'Marcus Bell in a red jacket with a backpack, behind the plane as its engines glow', caption: 'Marcus Bell, who talks to the radio' },
            { src: '/images/portfolio/warverse/hero-jo.jpg', alt: 'Jo Kowalski in glasses and a red hoodie, beside the plane at sunset', caption: 'Jo Kowalski, never without a camera' },
            { src: '/images/portfolio/warverse/hero-wes.jpg', alt: 'Wes Tanaka in glasses and a yellow hoodie, with two lit jet engines behind', caption: 'Wes Tanaka, who can fix anything' },
            { src: '/images/portfolio/warverse/hero-priya.jpg', alt: 'Priya Shah with pink curls and a lilac hoodie, with smoke and distant figures behind the plane', caption: 'Priya Shah, who hears trouble first' },
            { src: '/images/portfolio/warverse/heroes-run.jpg', alt: 'The five friends run across the airfield, with fires and the infected behind them', caption: 'Time to leave' },
            { src: '/images/portfolio/warverse/heroes-stand.jpg', alt: 'The five friends seen from behind, facing a crowd of the infected under a low sun', caption: 'Five against the dead' },
            { src: '/images/portfolio/warverse/heroes-group.jpg', alt: 'The five friends lined up in front of their plane, two of them waving', caption: 'Everybody in one piece' },
          ],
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
            'Every picture above comes from Terra Front, the real world of the three. These four introduce the others.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          items: [
            { src: '/images/portfolio/warverse/world-prism-rift.jpg', alt: 'Prism Rift: a violet base on coral and teal ground split by a glowing rift, beside a deep blue sea', caption: 'Prism Rift' },
            { src: '/images/portfolio/warverse/world-arcfoundry.jpg', alt: 'Arcfoundry: a brass base lit by teal crystal on dark paving, beside black water', caption: 'Arcfoundry' },
            { src: '/images/portfolio/warverse/prism-future-battle.jpg', alt: 'Prism Rift: pink and blue robots and tanks trade laser fire around a field of crystals, with the word Boom above them', caption: 'Prism Rift: the Future Era' },
            { src: '/images/portfolio/warverse/arcfoundry-sea-battle.jpg', alt: 'Arcfoundry: a brass warship launches a missile at sunset, on a sea veined with teal light', caption: 'Arcfoundry: a sea battle' },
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
            'Two resources that never mix make a better decision than two that do. ==Ammunition says stay, fuel says go home.==',
            'Effects have to leave room for the game. The brightest era was toned down until you could read the battlefield again.',
            'An enemy that knows only what it has heard is a fairer opponent than one that is simply given better aim.',
          ],
        },
      ],
    },
  ],
};

export default study;
