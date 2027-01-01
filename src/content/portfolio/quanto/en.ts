import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==Quanto==',
  subtitle: 'An offline unit converter that becomes a world to explore',
  appIcon: '/images/portfolio/quanto/icon.png',
  roles: ['Product Design', 'Learning Design', 'Design Systems', 'Kotlin Multiplatform'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Converter, reference and learning app' },
    { icon: 'schedule', label: 'Timeline', value: 'July – December 2026 · 22 commits' },
    { icon: 'build', label: 'Stack', value: 'Kotlin 2.2, Compose Multiplatform 1.7, Material 3' },
    { icon: 'devices', label: 'Platforms', value: 'Android' },
  ],
  actions: {
    store: {
      label: 'Get it on Google Play',
      href: 'https://play.google.com/store/apps/details?id=mini.worlld.quanto',
    },
    video: {
      label: 'Watch on YouTube',
      href: 'https://www.youtube.com/shorts/nYgCfMStwAA',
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
            'Quanto started as a plain unit converter. The redesign kept ==one accurate converter at the centre== and built around it: a knowledge base, a country explorer and optional learning games, all of it offline.',
            'The guiding question was how to make a utility worth exploring without making it worse as a utility. The answer was to make every playful layer optional: turn games off and Quanto is a clean converter and reference app.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '17', label: 'Unit categories', source: 'measured' },
            { value: '95', label: 'Units', source: 'measured' },
            { value: '85', label: 'Knowledge entries', source: 'measured' },
            { value: '6', label: 'Themed worlds', source: 'measured' },
          ],
        },
      ],
    },
    {
      key: 'structure',
      title: 'Structure',
      blocks: [
        {
          type: 'features',
          items: [
            { icon: 'swap_horiz', title: 'Convert', text: '17 categories from length to radiation, with history, favourites, the formula, an all-units table and a real-world comparison.' },
            { icon: 'menu_book', title: 'Learn', text: '9 topics, fact cards with scale bars, illustrated stories such as the Mars Climate Orbiter, and 3 hands-on labs.' },
            { icon: 'public', title: 'Explore', text: 'A pan-and-zoom world map with 27 countries, flags drawn in code and a compare tool.' },
            { icon: 'sports_esports', title: 'Play', text: 'A daily challenge, 3 daily missions, 5 trails of 5 stages and 22 achievements. All optional.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/quanto/01-home.jpg', alt: 'Home screen in the Discovery world, with Pip the guide and today’s challenge', caption: 'Home' },
            { src: '/images/portfolio/quanto/02-converter.jpg', alt: 'Converter turning 990 metres into feet, with a number pad', caption: 'Converter' },
            { src: '/images/portfolio/quanto/05-learn.jpg', alt: 'Engineering and architecture topic comparing the heights of famous buildings', caption: 'Learn' },
            { src: '/images/portfolio/quanto/03-countries.jpg', alt: 'United Kingdom country page with area, population and how people measure there', caption: 'Explore' },
          ],
        },
        {
          type: 'note',
          label: 'Navigation',
          text: 'Five tabs: Home, Convert, Learn, Explore and Play. Compact windows get a bottom bar; wider windows get a navigation rail. On desktop the converter accepts the number row and numpad directly.',
        },
      ],
    },
    {
      key: 'worlds',
      title: 'Worlds as Data',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Each world is a single data definition: a light and dark palette, a corner style, typography, a backdrop, density, a guide character, which sections appear on Home and which panels the converter shows. Adding a world means adding data, not screens.',
          ],
        },
        {
          type: 'features',
          items: [
            { icon: 'emoji_symbols', title: 'Discovery', text: 'Bright and very round, guided by Pip. Shows only content tagged for everyone.' },
            { icon: 'work', title: 'Professional', text: 'Neutral and compact, with no guide. The converter first.' },
            { icon: 'explore', title: 'Explorer', text: 'Parchment colours and a serif face, guided by Miles.' },
            { icon: 'science', title: 'Science', text: 'A dark lab grid with monospaced numbers, guided by Kelvin.' },
            { icon: 'route', title: 'Adventure', text: 'Trail colours, guided by Summit.' },
            { icon: 'rocket_launch', title: 'Cosmic', text: 'Deep space with cut corners, guided by Lumi.' },
          ],
        },
        {
          type: 'gallery',
          orientation: 'portrait',
          items: [
            { src: '/images/portfolio/quanto/04-science.jpg', alt: 'Temperature converter in the dark Science world', caption: 'Science world' },
            { src: '/images/portfolio/quanto/07-cosmic.jpg', alt: 'Home in the Cosmic world, with Lumi the guide and a quick-convert panel', caption: 'Cosmic world' },
            { src: '/images/portfolio/quanto/06-trail.jpg', alt: 'The Ruler Ridge trail drawn as an elevation profile, with stage 3 selected and its questions listed', caption: 'Trail' },
            { src: '/images/portfolio/quanto/08-compare.jpg', alt: 'Japan and the United States compared on a map, by distance and area', caption: 'Compare' },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'All illustrations, from the guides and backdrops to the flags and confetti, are drawn with Canvas in code. There is no raster art in the interface.',
          ],
        },
      ],
    },
    {
      key: 'gamification',
      title: 'Gamification Without Pressure',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The rule for Play was written before any of it was built: no streaks, no timers, no loss messaging, no sound. Daily missions are the same for everyone and expire quietly at midnight. XP rewards trying something new, not repeating it.',
            'Levels follow 50 · n · (n − 1) XP up to level 30. Four worlds open at levels 2 to 5, but only while games are on; turn gamification off and every world is available from the start. Choosing a world once is the whole onboarding.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'toggle_on', label: 'Gamification can be switched off' },
            { icon: 'animation', label: 'Reduced motion follows the system or the app setting' },
            { icon: 'lightbulb', label: 'An explanation after every answer' },
            { icon: 'event', label: 'Daily content seeded by date, no server' },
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
            { icon: 'architecture', title: 'From monolith to system', text: 'An 830-line App.kt holding the whole UI became a layered, data-driven design system and a world registry.' },
            { icon: 'devices', title: 'Android to multiplatform', text: 'An Android-only module migrated to Kotlin Multiplatform with a desktop target, almost all code in common.' },
            { icon: 'fact_check', title: 'Correctness first', text: 'A sign error made 0 °C read as −32 °F. It was fixed and pinned with tests; number formatting is locale-independent.' },
            { icon: 'image', title: 'Store art rendered from real screens', text: 'A test harness renders the actual screens to PNG, and one Gradle task produces the feature graphic, icon and screenshots.' },
          ],
        },
        {
          type: 'note',
          label: 'Cloud save, without an account wall',
          text: 'On Android, signing in with Google Play Games keeps a copy of your progress. It is optional: the app works the same without it, and it never replaces or imports a save without asking first.',
        },
        {
          type: 'metrics',
          items: [
            { value: '11.5k', label: 'Lines of Kotlin', source: 'measured' },
            { value: '63', label: 'Source files', source: 'measured' },
            { value: '77', label: 'Accessibility labels', source: 'measured' },
            { value: '27', label: 'Countries', source: 'measured' },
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
            '==A utility earns play only if play can be removed.== The off switch shaped every other decision.',
            'Theming by data (palette, shape, type, guide) scales further than theming by screen.',
            'Calm gamification is a constraint worth writing down first; it rules out half the usual patterns.',
            'Accuracy is the product. One wrong temperature formula undoes any amount of polish.',
          ],
        },
      ],
    },
  ],
};

export default study;
