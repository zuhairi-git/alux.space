import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Mug ==Squads==',
  subtitle: 'Kitchen mugs as tiny heroes, balanced by tests',
  appIcon: '/images/portfolio/mug-squads/icon.png',
  roles: ['Game Design', 'Systems & Economy Design', 'Character Art', 'Kotlin Multiplatform'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Free-to-play casual action RPG' },
    { icon: 'schedule', label: 'Timeline', value: 'July – December 2026 · 116 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin 2.2, Compose Multiplatform 1.7, Blender for one art world' },
    { icon: 'devices', label: 'Platforms', value: 'Android' },
  ],
  actions: {
    store: {
      label: 'Get it on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.mugsquad',
    },
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/lK2mH1FeAog',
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
            'The kettle-queen has been taken under the counter, and a squad of kitchen mugs chases her back through history. Mug Squads is a casual action RPG: fights run themselves, and ==the player makes the choices that matter== between them.',
            'The interesting part is under the surface. With 16 heroes, 55 weapons, 20 skill cards and 100 stages, the economy is large enough to break easily, so balance is written as tests that fail the build, and one of them plays the whole campaign.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '100', label: 'Stages in 8 eras', source: 'measured' },
            { value: '16', label: 'Heroes in 4 classes', source: 'measured' },
            { value: '55', label: 'Weapons', source: 'measured' },
            { value: '6', label: 'Languages', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'loop',
      title: 'The Loop',
      blocks: [
        {
          type: 'features',
          items: [
            { icon: 'home', title: '1 · Prepare', text: 'Pick a hero, gear and stage.' },
            { icon: 'swords', title: '2 · Fight', text: '14 waves and a boss on a side-on lane. Tap to move, tap the ability, pick a skill card after each wave.' },
            { icon: 'diamond', title: '3 · Pour', text: 'Earned balls drop through a payout board of ×2 to ×8 gates, with one ÷2 gate to keep it honest.' },
            { icon: 'trending_up', title: '4 · Grow', text: 'Spend on 6 upgrade tracks, merge gear across 6 tiers and unlock heroes.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/mug-squads/01-arena.jpg', alt: 'Big Mug, with hammer and shield, blows an enemy apart on a frozen lake: a fireball and flying armour, and wave 1 is cleared', caption: 'Arena' },
            { src: '/images/portfolio/mug-squads/03-payout.jpg', alt: 'Payout board: balls fall through gates from ×2 to ×8, past one ÷2 gate, into a smiling cup', caption: 'Payout board' },
            { src: '/images/portfolio/mug-squads/02-hero-deck.jpg', alt: 'Skill pick after wave 1: Tempered Glaze, Cool Head and Light Footing, with a reroll offer', caption: 'Skill pick' },
            { src: '/images/portfolio/mug-squads/06-eras.jpg', alt: 'The Modern Era page with its trial, its technology bonus and the enemies it fields', caption: 'Eras' },
          ],
        },
        {
          type: 'note',
          label: 'Tone',
          text: 'No energy timers and no in-app purchases. A daily gift is free. On Android a short ad may follow every fifth wave, never within 90 seconds of the last one. Rewarded ads are always the player’s choice and pay out only if watched.',
        },
      ],
    },
    {
      key: 'balance',
      title: 'Balance as Code',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Weapons are a choice, not an upgrade. Strength multiplied by attack speed stays between 0.91 and 1.07 for every weapon, and a WeaponBalanceTest fails the build if any weapon beats another on every axis. A new weapon cannot quietly become the only right answer.',
            'The same idea runs through progression. Each era is at least as hard as the one before, upgrade costs grow by ×1.36 per level, and clearing an era grants a permanent technology bonus so the player feels the history they have crossed.',
            'Rules about single numbers were not enough, because progress is many numbers at once. A progression simulator now plays the whole ladder with human habits: it picks cards, buys upgrades and replays a stage when stuck. The aim is that about two of three new stages are won on the first try. If a player keeps losing one, a second wind adds 8% strength per loss, up to 40%.',
            'One gate shows why this matters. The penalty on the payout board used to take away three balls, which a large pour never noticed. It now halves what passes through.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'rule', label: 'Weapon power band 0.91 – 1.07' },
            { icon: 'trending_up', label: 'Upgrade cost ×1.36 per level' },
            { icon: 'insights', label: 'Era difficulty never drops' },
            { icon: 'replay', label: 'Replaying a cleared stage pays a quarter' },
            { icon: 'label', label: '20 skill cards, free pick, paid reroll' },
          ],
        },
      ],
    },
    {
      key: 'art',
      title: 'Characters & Worlds',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The game first used licensed art. It was replaced entirely with characters drawn in code on one shared skeleton, in a “fired toy” style: one line, one light, and material that says the role. Every figure must stay recognisable at 44 dp.',
            'The Realistic world has since taken the next step. Its mugs and weapons are modelled in Blender as real toys, rendered to images and moved by the same skeleton, so a fight plays exactly as before. Cartoon and Multiverse are still drawn in code.',
            'Shapes are built once, so a fight allocates nothing per frame. Every beaten enemy goes up in a fireball baked from a 3D fluid simulation, with its own armour thrown out of the blast, and haptics separate a light tick on navigation from a heavy thud on big hits. More than 50 sound effects are synthesized without an audio file, and the mugs speak through the device’s own voice in six languages.',
          ],
        },
        {
          type: 'heading',
          text: 'Three worlds, one save',
        },
        {
          type: 'prose',
          paragraphs: [
            'Realistic, Cartoon and Multiverse are three complete art skins over the same game and the same save file. No screen knows which world it is in. A WorldSaveTest proves that the same seeded run produces an identical result in every skin, so art can never change the outcome.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/mug-squads/11-worlds.jpg', alt: 'World picker showing the same mug in the Realistic and Cartoon worlds', caption: 'World picker' },
            { src: '/images/portfolio/mug-squads/12-second-era.jpg', alt: 'A fight on an Italian square, with a bell tower and a cathedral dome, in the Realistic world', caption: 'Piazza, Realistic' },
            { src: '/images/portfolio/mug-squads/13-multiverse.jpg', alt: 'A fight outside a Roman arena in the Multiverse world, as a pink comic with halftone dots', caption: 'Roman arena, Multiverse' },
            { src: '/images/portfolio/mug-squads/09-final-fight.jpg', alt: 'The final fight against the Bitter Dregs on a space station above the Earth', caption: 'Final fight' },
            { src: '/images/portfolio/mug-squads/07-upgrades.jpg', alt: 'Upgrade stats for damage, health, armor and attack speed, with coin costs', caption: 'Upgrades' },
            { src: '/images/portfolio/mug-squads/05-collection.jpg', alt: 'Mug collection showing 9 of 16 heroes, with filters by class', caption: 'Collection' },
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
            { icon: 'diamond', title: 'Deterministic simulation', text: 'The run and payout engines are pure Kotlin with a seeded random generator, independent of how they are drawn.' },
            { icon: 'speed', title: 'Adaptive frame rate', text: 'Quality and frame rate adjust on the fly from measured frame times, with manual caps from 30 to 120 fps.' },
            { icon: 'folder', title: 'Saves without migrations', text: 'One JSON blob per platform. New fields are designed so an empty value means the original behaviour. A Google Play Games sign-in adds an optional cloud save.' },
            { icon: 'image', title: 'Real screenshots, rendered', text: 'Store screenshots are rendered off-screen from the real UI, and a dev flag opens any stage with a believable account.' },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '71.4k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '231', label: 'Automated tests', source: 'measured' },
            { value: '40', label: 'Enemy types', source: 'measured' },
            { value: '19', label: 'Bosses, plus a two-demon finale', source: 'measured' },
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
            'Balance rules belong in tests. ==A spreadsheet can be ignored; a failing build cannot.==',
            'Separating simulation from skin made three art worlds possible without touching the engine, and later let one of them move to 3D renders.',
            'Replacing licensed art with my own characters was the biggest rewrite and the best decision: it gave the game its own identity.',
            'Generous economics (no timers, free picks) still need a sink. Rerolls and merges carry that weight.',
          ],
        },
      ],
    },
  ],
};

export default study;
