import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Mug Squads',
  subtitle: 'Kitchen mugs as tiny heroes, balanced by tests',
  appIcon: '/images/portfolio/mug-squads/icon.png',
  roles: ['Game Design', 'Systems & Economy Design', 'Character Art in Code', 'Kotlin Multiplatform'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Free-to-play casual action RPG' },
    { icon: 'schedule', label: 'Timeline', value: 'July – December 2026 · 82 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin 2.2, Compose Multiplatform 1.7, kotlinx-serialization' },
    { icon: 'devices', label: 'Platforms', value: 'Android, desktop (Windows, macOS, Linux)' },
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
            'The kettle-queen has been taken under the counter, and a squad of kitchen mugs chases her back through history. Mug Squads is a casual action RPG: fights run themselves, and the player makes the choices that matter between them.',
            'The interesting part is under the surface. With 16 heroes, 55 weapons, 20 skill cards and 100 stages, the economy is large enough to break easily, so balance is written as tests that fail the build.',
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
            { icon: 'diamond', title: '3 · Pour', text: 'Earned balls drop through a payout board of ×2 to ×8 gates, with one −3 gate to keep it honest.' },
            { icon: 'trending_up', title: '4 · Grow', text: 'Spend on 6 upgrade tracks, merge gear across 6 tiers and unlock heroes.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/mug-squads/01-arena.jpg', alt: 'Arena fight: Big Mug swings an axe at an enemy on wave 1 of 15', caption: 'Arena' },
            { src: '/images/portfolio/mug-squads/03-payout.jpg', alt: 'Payout board with multiplier gates pouring balls into a smiling cup', caption: 'Payout board' },
            { src: '/images/portfolio/mug-squads/02-hero-deck.jpg', alt: 'Skill pick after wave 1: three skill cards of different rarity, with a reroll offer', caption: 'Skill pick' },
            { src: '/images/portfolio/mug-squads/06-eras.jpg', alt: 'The Modern Era page with its trial, its technology bonus and the enemies it fields', caption: 'Eras' },
          ],
        },
        {
          type: 'note',
          label: 'Tone',
          text: 'No energy timers and no in-app purchases. A daily gift is free. Rewarded ads only pay out if the ad was actually watched, and the ad layer is currently switched off.',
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
            'The same idea runs through progression. Each era is at least as hard as the one before, upgrade costs grow by ×1.32 per level, and clearing an era grants a permanent technology bonus so the player feels the history they have crossed.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'rule', label: 'Weapon power band 0.91 – 1.07' },
            { icon: 'trending_up', label: 'Upgrade cost ×1.32 per level' },
            { icon: 'insights', label: 'Era difficulty never drops' },
            { icon: 'label', label: '20 skill cards, free pick, paid reroll' },
          ],
        },
      ],
    },
    {
      key: 'art',
      title: 'Characters Drawn in Code',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The game first used licensed art. It was replaced entirely with characters drawn in code on one shared skeleton, in a “fired toy” style: one line, one light, and material that says the role. Every figure must stay recognisable at 44 dp.',
            'Shapes are built once, so a fight allocates nothing per frame. Nine knockout animations are chosen by the weapon that landed the last blow, and haptics separate a light tick on navigation from a heavy thud on big hits.',
          ],
        },
        {
          type: 'heading',
          text: 'Three worlds, one save',
        },
        {
          type: 'prose',
          paragraphs: [
            'Cartoon, Realistic and Multiverse are three complete art skins over the same game and the same save file. No screen knows which world it is in. A WorldSaveTest proves that the same seeded run produces an identical result in every skin, so art can never change the outcome.',
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/mug-squads/11-worlds.jpg', alt: 'World picker showing the same mug in the Multiverse and Cartoon worlds', caption: 'World picker' },
            { src: '/images/portfolio/mug-squads/09-final-fight.jpg', alt: 'The final fight against the Bitter Dregs in the Multiverse world', caption: 'Final fight' },
            { src: '/images/portfolio/mug-squads/07-upgrades.jpg', alt: 'Upgrade stats for damage, health, armor and attack speed, with coin costs', caption: 'Upgrades' },
            { src: '/images/portfolio/mug-squads/05-collection.jpg', alt: 'Mug collection showing 14 of 16 heroes, filtered by class', caption: 'Collection' },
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
            { icon: 'folder', title: 'Saves without migrations', text: 'One JSON blob per platform. New fields are designed so an empty value means the original behaviour.' },
            { icon: 'image', title: 'Real screenshots, rendered', text: 'Store screenshots are rendered off-screen from the real UI, and a dev flag opens any stage with a believable account.' },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '46.7k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '19', label: 'Test files', source: 'measured' },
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
            'Balance rules belong in tests. A spreadsheet can be ignored; a failing build cannot.',
            'Separating simulation from skin made three art worlds possible without touching the engine.',
            'Replacing licensed art with a code-drawn system was the biggest rewrite and the best decision: it gave the game its own identity.',
            'Generous economics (no timers, free picks) still need a sink. Rerolls and merges carry that weight.',
          ],
        },
      ],
    },
  ],
};

export default study;
