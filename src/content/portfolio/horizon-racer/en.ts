import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Horizon ==Racer==',
  subtitle: 'Five games behind one garage, and not one image file',
  appIcon: '/images/portfolio/horizon-racer/icon.png',
  roles: ['Game Design', 'Art Direction', 'Systems Design', 'Kotlin Multiplatform', 'Store Release'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Racing and puzzle collection' },
    { icon: 'schedule', label: 'Timeline', value: 'August – December 2026 · 57 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin 2.2, Compose Multiplatform 1.7, Canvas, Kotlin/Wasm' },
    { icon: 'devices', label: 'Platforms', value: 'Android' },
  ],
  actions: {
    store: {
      label: 'Get it on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.horizonracer',
    },
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/6v9J4TUFn-k',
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
            'Horizon Racer started as one road running to the horizon and grew into a platform for games about driving. Three are races and two are quick traffic puzzles. They share a garage, a wallet and a driver level, so ==a coin earned in one is worth the same in all of them.==',
            'Everything on screen is drawn by the game itself, and everything you hear is synthesized. The app carries no pictures and no recordings, and it plays offline.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '5', label: 'Games in one app', source: 'measured' },
            { value: '149', label: 'Events and levels', source: 'measured' },
            { value: '21', label: 'Vehicles', source: 'measured' },
            { value: '188', label: 'Automated tests', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'worlds',
      title: 'Five Worlds',
      blocks: [
        {
          type: 'features',
          items: [
            { icon: 'mountain-sun', title: 'High Country', text: 'Racing on an open road through foothills, canyon and snow, while the light moves from noon to aurora. 20 events.' },
            { icon: 'city', title: 'Neon Streets', text: 'Street racing through live traffic. Drift, slipstream and near misses fill the nitro. 25 events of five kinds.' },
            { icon: 'mountains', title: 'Summit Fever', text: 'A side-on hill climb with sprung wheels, real balance and a fuel tank running down. 72 events in twelve chapters.' },
            { icon: 'track_changes', title: 'Halo City', text: 'A ring road in the sky. One tap sends a pod up the ramp and, with luck, into a gap. 16 shifts.' },
            { icon: 'square-parking', title: 'Parkside', text: 'A full car park with one way out. Slide the cars out in the right order, past the sweepers. 16 lots.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/horizon-racer/high-country.jpg', alt: 'High Country: a yellow car behind a truck on an open road, with balloons, a windmill and a stone viaduct ahead', caption: 'High Country' },
            { src: '/images/portfolio/horizon-racer/neon-downtown.jpg', alt: 'Neon Streets: six cars crossing the start line on a glowing road towards a violet skyline', caption: 'Neon Streets, start' },
            { src: '/images/portfolio/horizon-racer/neon-drift.jpg', alt: 'Neon Streets: a red car drifting through a bend at dusk under a horse drawn in the sky by drones', caption: 'Neon Streets, drift' },
            { src: '/images/portfolio/horizon-racer/neon-rain.jpg', alt: 'Neon Streets: racing by the docks in the rain, with a bird of light above the road', caption: 'Neon Streets, rain' },
            { src: '/images/portfolio/horizon-racer/summit-mesa.jpg', alt: 'Summit Fever: a buggy passes a cactus in front of red mesas at sunset, with a full fuel tank', caption: 'Summit Fever, mesa' },
            { src: '/images/portfolio/horizon-racer/summit-avalanche.jpg', alt: 'Summit Fever: a buggy on snow with an avalanche 12 metres behind it', caption: 'Summit Fever, avalanche' },
            { src: '/images/portfolio/horizon-racer/halo-city.jpg', alt: 'Halo City: pods queue on two ramps below a glowing ring road, with a floating city behind', caption: 'Halo City' },
            { src: '/images/portfolio/horizon-racer/parkside.jpg', alt: 'Parkside: a packed car park at midnight under a full moon, with three sweepers circling it and 4 of 22 cars out', caption: 'Parkside' },
          ],
        },
      ],
    },
    {
      key: 'design',
      title: 'Design Decisions',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'A race should change while you are in it. In Neon Streets the street lights come on, the rain rolls in and the road starts to mirror the sky. Checkpoints are marked by a drone show that draws a new figure above the road each time, so progress is something you look up at rather than read.',
            'Rivals are drivers, not obstacles. They choose their lines through traffic, save nitro for the straights, defend their place and make mistakes.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'landscape',
          items: [
            { src: '/images/portfolio/horizon-racer/high-country-race.jpg', alt: 'High Country in landscape: an orange supercar drifting on nitro at 292 km/h between giant glowing mushrooms, first of six under two moons', caption: 'High Country, landscape' },
            { src: '/images/portfolio/horizon-racer/halo-city-wide.jpg', alt: 'Halo City in landscape: twin ramps feed pods onto the ring, 6 of 20 merged', caption: 'Halo City, landscape' },
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'palette', label: '2 looks: Lifelike and Storybook' },
            { icon: 'layers', label: '3 universes over every world' },
            { icon: 'build', label: '4 upgrade tracks per vehicle' },
            { icon: 'smartphone', label: 'Touch, tilt or keyboard' },
          ],
        },
        {
          type: 'note',
          label: 'What was taken out',
          text: 'A cockpit view and a pixel-art look for the cars were both built, and both came out again in December, when the work moved to new worlds and to universes that restyle the whole picture at once.',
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
            'A world is a contract. It brings its own rules, events, vehicles and drawing, and the app around it never asks which one it is showing. Adding a world means adding one line to a list, which is how two games became five.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'car-side', title: 'Cars are solid', text: 'A test drives every event from start to finish and fails if any two cars ever overlap.' },
            { icon: 'smart_toy', title: 'Balanced by bots', text: 'Bots drive the events without a screen, to check that a medal is within reach and a rival is beatable.' },
            { icon: 'image', title: 'Art with a baseline', text: 'Every vehicle and scene is rendered to a gallery and compared with the last approved one.' },
            { icon: 'store', title: 'Store art from the game', text: 'Icon, feature graphic and screenshots all come out of the same drawing code as the game.' },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '67.0k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '334', label: 'Source files', source: 'measured' },
            { value: '0', label: 'Image or audio files', source: 'measured' },
            { value: '1.1.10', label: 'Current version', source: 'measured' },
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
            '==A shared garage is a promise.== Prices have to be fair in every world before a common wallet feels generous.',
            'When a world is a contract rather than a special case, the rest of the app does not have to know how many there are.',
            'Taking out a finished feature is part of the work. A style that changes everything replaced one that changed only the cars.',
            'Small puzzles next to long races give the app a reason to be opened for two minutes.',
          ],
        },
      ],
    },
  ],
};

export default study;
