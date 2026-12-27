import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Game Development & Marketing ==Strategy==',
  subtitle:
    'A data-driven approach to game design, UX, and growth strategy — from user personas to launch plans.',
  roles: ['Game Design', 'Marketing Strategy', 'User Research', 'Growth'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Strategic Case Study' },
    { icon: 'target', label: 'Focus', value: 'Development & Marketing' },
    { icon: 'build', label: 'Methods', value: 'Personas, Data Analysis, A/B Testing' },
    { icon: 'devices', label: 'Platform', value: 'Mobile, PC, Console' },
  ],
  actions: {
    prototype: 'Try the economy model',
  },
  chapters: [
    {
      key: 'market-and-audience',
      title: 'Market Research & Audience',
      icon: 'analytics',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'This strategic case study bridges game design, marketing strategy, and user research into a unified framework. Every decision — from mechanics to monetization — is ==grounded in audience data== and validated through user personas.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '$187.7B', label: 'Global Gaming Market, 2024 Revenue', source: 'illustrative' },
            { value: '49%', label: 'Mobile Gaming Share, the largest segment', source: 'illustrative' },
            { value: '28 min', label: 'Average Session Length, Mobile F2P', source: 'illustrative' },
            { value: '3.4B', label: 'Global Gamers, active players', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'Competitive Analysis' },
        {
          type: 'prose',
          paragraphs: [
            'Market research revealed an underserved segment: games combining skill-based PvP with rich narrative and fair monetization. Top competitors favor either hardcore or casual segments, leaving the “skilled mid-core” underserved.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '12', label: 'Direct Competitors', source: 'illustrative' },
            { value: '$2.4B', label: 'Market Opportunity', source: 'illustrative' },
            { value: '$1.80', label: 'Average CPI', source: 'illustrative' },
            { value: 'n=1,200', label: 'Survey data behind the personas', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'User Personas & Audience Research' },
        {
          type: 'prose',
          paragraphs: [
            'These personas are built from survey data, behavioral analytics, and market research to inform every design and marketing decision.',
          ],
        },
        {
          type: 'personas',
          labels: {
            traits: 'Favorite Genres',
            needs: 'Motivation',
            goals: 'Spending Behavior',
            painPoints: 'Pain Points',
          },
          items: [
            {
              name: 'Victor Chen',
              role: 'Student / Part-time Streamer',
              photo: '/images/portfolio/profile-img/vector-chen.jpg',
              quote: '“I want to show off my skills and look good doing it.”',
              facts: [
                { label: 'Age', value: '16–22' },
                { label: 'Weekly Play', value: '20–30 hrs' },
                { label: 'Platforms', value: 'Mobile, PC, Console' },
              ],
              traits: ['Battle Royale', 'MOBAs', 'Action RPGs'],
              needs: ['Competition', 'Social validation', 'Streaming content'],
              goals: ['Spends on cosmetics & battle passes ($10–25/mo)'],
              painPoints: ['Pay-to-win mechanics', 'Slow matchmaking', 'Lack of cross-play'],
            },
            {
              name: 'Vivian Wonderoos',
              role: 'UX Designer / Casual Gamer',
              photo: '/images/portfolio/profile-img/vivian-wonderoos.jpg',
              quote: '“Games are my creative escape — don’t ruin it with pop-ups.”',
              facts: [
                { label: 'Age', value: '25–34' },
                { label: 'Weekly Play', value: '5–10 hrs' },
                { label: 'Platforms', value: 'Mobile, Nintendo Switch' },
              ],
              traits: ['Puzzle', 'Narrative Adventure', 'Simulation'],
              needs: ['Relaxation', 'Narrative immersion', 'Aesthetic pleasure'],
              goals: ['Selective premium purchases ($5–15/mo)'],
              painPoints: ['Aggressive monetization', 'Excessive notifications', 'Time-gated content'],
            },
            {
              name: 'Marcus Johnson',
              role: 'Software Engineer / Hardcore Gamer',
              photo: '/images/portfolio/profile-img/markus-johnson.jpg',
              quote: '“Give me systems I can master over hundreds of hours.”',
              facts: [
                { label: 'Age', value: '28–40' },
                { label: 'Weekly Play', value: '15–25 hrs' },
                { label: 'Platforms', value: 'PC, Console' },
              ],
              traits: ['Strategy', 'Survival', 'MMORPGs'],
              needs: ['Mastery', 'Deep progression systems', 'Community leadership'],
              goals: ['High-value purchases for meaningful content ($30–60/mo)'],
              painPoints: ['Shallow endgame', 'Server instability', 'Lack of mod support'],
            },
            {
              name: 'Yuki Tanaka',
              role: 'Content Creator / Community Manager',
              photo: '/images/portfolio/profile-img/yuki-tanaka.jpg',
              quote: '“The best games are the ones I play with my community.”',
              facts: [
                { label: 'Age', value: '18–28' },
                { label: 'Weekly Play', value: '10–20 hrs' },
                { label: 'Platforms', value: 'Mobile, PC' },
              ],
              traits: ['Co-op RPGs', 'Social Sims', 'Party Games'],
              needs: ['Social connection', 'Community building', 'Co-op experiences'],
              goals: ['Social/gifting purchases & subscriptions ($15–30/mo)'],
              painPoints: ['Solo-focused design', 'Toxic communities', 'No guild systems'],
            },
          ],
        },
        {
          type: 'matrix',
          caption: 'What each persona led to',
          columns: ['Persona', 'Design Decisions', 'Marketing Approach'],
          rows: [
            {
              header: 'Victor',
              cells: ['Competitive ranked modes + cosmetic shop', 'Twitch/YouTube influencer campaigns'],
            },
            {
              header: 'Vivian',
              cells: ['Accessibility features + ethical monetization', 'ASO + aesthetic social media content'],
            },
            {
              header: 'Marcus',
              cells: ['Deep progression + endgame systems', 'Community forums + dev diaries'],
            },
            {
              header: 'Yuki',
              cells: ['Social guilds + co-op content pipeline', 'Discord community + creator program'],
            },
          ],
        },
      ],
    },
    {
      key: 'concept-and-ux',
      title: 'Game Concept, Mechanics & UX',
      icon: 'sports_esports',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            '**Core Vision.** A narrative-driven action RPG combining skill-based combat, social cooperative systems, and a fair free-to-play monetization model — designed to serve all four target personas.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Mechanics and who they are for',
          columns: ['Mechanic', 'How it works', 'Why it is in the game'],
          rows: [
            {
              header: 'Core Loop',
              cells: [
                'Explore → Battle → Loot → Upgrade — a satisfying loop',
                'Driven by persona research: target players prioritize progression.',
              ],
            },
            {
              header: 'Social Systems',
              cells: [
                'Guild alliances, real-time co-op raids, and social gifting.',
                'Designed for Yuki’s persona — players who stay longer with social features.',
              ],
            },
            {
              header: 'Skill-Based PvP',
              cells: [
                'ELO-ranked matchmaking with seasonal leagues.',
                'Victor’s persona data shows competitive players have higher ARPU.',
              ],
            },
            {
              header: 'Dynamic Difficulty',
              cells: [
                'ML-powered difficulty scaling that adapts to player skill.',
                'Reduces churn for Vivian’s casual segment.',
              ],
            },
            {
              header: 'Narrative Branching',
              cells: [
                'Choice-driven story with 4 endings.',
                'Vivian’s persona research shows narrative games see higher completion rates.',
              ],
            },
            {
              header: 'Live Events',
              cells: [
                'Time-limited seasonal events with exclusive rewards.',
                'Data shows lapsed players return during major events.',
              ],
            },
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '73%', label: 'Target players who prioritize progression', source: 'illustrative' },
            { value: '2.4×', label: 'Longer stay among players with social features', source: 'illustrative' },
            { value: '40%', label: 'Higher ARPU among competitive players', source: 'illustrative' },
            { value: '58%', label: 'Higher completion rates in narrative games', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'UX Design Principles' },
        {
          type: 'features',
          items: [
            {
              icon: 'school',
              title: 'Onboarding Flow',
              text: 'Progressive disclosure tutorial — 3 guided sessions introducing mechanics gradually.',
            },
            {
              icon: 'accessibility_new',
              title: 'Accessibility',
              meta: 'WCAG 2.1 AA',
              text: 'Full colorblind modes, scalable UI, one-handed controls, subtitles with speaker identification.',
            },
            {
              icon: 'hourglass_top',
              title: 'Session Design',
              meta: '3–45 min range',
              text: 'Meaningful 3-minute sessions for mobile, with deep 45+ minute sessions for PC/console. Respects all persona time budgets.',
            },
            {
              icon: 'notifications_off',
              title: 'Notification Ethics',
              meta: 'Opt-in only',
              text: 'Opt-in smart notifications only. Vivian’s persona data: casual players uninstall games with aggressive push notifications.',
            },
          ],
        },
        {
          type: 'metrics',
          items: [
            {
              value: '42% → 11%',
              label: 'Tutorial skip rate before and after A/B testing',
              source: 'illustrative',
            },
            {
              value: '31%',
              label: 'Less churn in the casual segment with dynamic difficulty',
              source: 'illustrative',
            },
            {
              value: '67%',
              label: 'Casual players who uninstall games with aggressive push notifications',
              source: 'illustrative',
            },
          ],
        },
      ],
    },
    {
      key: 'economy-and-retention',
      title: 'Economy & Long-Term Retention',
      icon: 'payments',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'A fair monetization model designed from persona data — zero pay-to-win mechanics, focusing on cosmetic purchases and opt-in ad viewing.',
          ],
        },
        {
          type: 'shares',
          label: 'Projected Revenue Split',
          source: 'estimated',
          items: [
            {
              label: 'Cosmetic Shop',
              value: 45,
              text: 'Skins, emotes, effects — no gameplay advantage. Validated by Victor’s persona: willingness to pay for self-expression.',
            },
            {
              label: 'Battle Pass',
              value: 30,
              text: '$9.99/season with guaranteed value. Marcus’s data: high-engagement players prefer predictable spending.',
            },
            {
              label: 'Ad Monetization',
              value: 15,
              text: 'Opt-in rewarded videos only. Respects Vivian’s anti-interruption preference while monetizing non-payers.',
            },
            {
              label: 'Starter Packs',
              value: 10,
              text: 'One-time value offers at key progression gates. Conversion-optimized for new players at hours 2, 5, and 10.',
            },
          ],
        },
        {
          type: 'prose',
          paragraphs: [
            'Under the shop runs a second economy, the one inside the core loop: loot pays coins and upgrades take them back. The model below puts that balance next to the retention curve, so you can see how many players are still there when the coins run out.',
          ],
        },
        {
          type: 'demo',
          id: 'game-economy',
          title: 'Thirty days of coins and retention',
          intro:
            'Choose a persona, then move the sliders. The charts, the figures and the advice are calculated as you go. Point at a chart or use the **Day** slider to read one day.',
        },
        { type: 'heading', text: 'Long-Term Retention' },
        {
          type: 'prose',
          paragraphs: ['Five tactics give players a reason to come back.'],
        },
        {
          type: 'list',
          items: [
            '**Battle Pass System.** Free + premium track with 100 tiers. Marcus’s persona data: progression-focused players convert at a higher rate than average.',
            '**Daily Reward Calendar.** Escalating value over 30 days with a premium milestone at day 7. Designed to convert Vivian’s casual segment.',
            '**Guild Wars & Seasons.** Quarterly competitive seasons with guild leaderboards. Yuki’s persona: social competition drives session frequency.',
            '**Re-engagement Campaigns.** Personalized push + email for lapsed users at D3, D7, D14, D30 with escalating incentives.',
            '**Player Milestones.** Celebrate achievements at 1hr, 10hr, 100hr with shareable cards. Leverages Victor’s streamer persona behavioral data.',
          ],
        },
        {
          type: 'metrics',
          items: [
            { value: '+28%', label: 'D30 retention with the battle pass', source: 'illustrative' },
            { value: '3×', label: 'Conversion of progression-focused players against the average', source: 'illustrative' },
            { value: '+15%', label: 'DAU with the daily reward calendar', source: 'illustrative' },
            { value: '+42%', label: 'Social engagement with guild wars and seasons', source: 'illustrative' },
            { value: '2.1×', label: 'Session frequency with social competition', source: 'illustrative' },
            { value: '12%', label: 'Reactivation rate of re-engagement campaigns', source: 'illustrative' },
            { value: '+23%', label: 'Share rate with player milestones', source: 'illustrative' },
            { value: '67%', label: 'Lapsed players who return during major events', source: 'illustrative' },
          ],
        },
      ],
    },
    {
      key: 'development',
      title: 'Development Phases & Timeline',
      icon: 'schedule',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Five phases, 48 weeks in all, lead to the global launch. Live operations go on after it.',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Concept & Pre-Production',
              meta: '8 weeks',
              points: [
                'Core game concept definition',
                'Competitive landscape analysis',
                'Technical feasibility study',
                'Art style exploration & mood boards',
                'Initial GDD (Game Design Document)',
              ],
            },
            {
              title: 'Prototyping',
              meta: '6 weeks',
              points: [
                'Core loop implementation',
                'Control scheme validation',
                'Player feedback loops (haptics, audio)',
                'Vertical slice build',
                'Early playtesting sessions',
              ],
            },
            {
              title: 'Production',
              meta: '20 weeks',
              points: [
                'Full feature development sprint cycles',
                'Asset pipeline & art production',
                'Sound design & music integration',
                'Backend infrastructure & analytics SDK',
                'Progressive QA integration',
              ],
            },
            {
              title: 'Polish & Testing',
              meta: '8 weeks',
              points: [
                'Performance optimization passes',
                'Accessibility compliance audit',
                'Closed beta testing program',
                'Crash rate & ANR optimization',
                'Localization across 12 languages',
              ],
            },
            {
              title: 'Soft Launch',
              meta: '6 weeks',
              points: [
                'Geo-restricted release (3 markets)',
                'KPI benchmarking (D1/D7/D30)',
                'Economy balancing iteration',
                'Server load & scalability testing',
                'Ad mediation calibration',
              ],
            },
            {
              title: 'Global Launch & Live Ops',
              meta: 'Ongoing',
              points: [
                'Worldwide simultaneous release',
                'Season pass & event calendar',
                'Community feedback integration',
                'Monthly content updates',
                'A/B testing monetization',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'marketing-and-launch',
      title: 'Marketing Strategy, Launch & Community',
      icon: 'campaign',
      blocks: [
        {
          type: 'quote',
          text: '“The fair skill-based RPG that respects your time and wallet.”',
          cite: 'Positioning & Branding',
        },
        {
          type: 'prose',
          paragraphs: [
            'Brand identity merges cinematic visuals with approachable gameplay — attracting both Victor’s competitive drive and Vivian’s aesthetic sensibility.',
          ],
        },
        {
          type: 'chips',
          items: [
            { icon: 'campaign', label: 'Brand Voice: Bold, fair, community-first' },
            { icon: 'palette', label: 'Visual Identity: Cinematic yet playful' },
            { icon: 'verified', label: 'Value Proposition: Zero pay-to-win, everyone belongs' },
          ],
        },
        {
          type: 'matrix',
          caption: 'Acquisition channels and targets',
          columns: ['Channel', 'Approach', 'Target'],
          rows: [
            {
              header: 'Influencer Partnerships',
              cells: [
                'Micro-influencers (10K–100K) for authenticity, macro for launch. Focus on gameplay, not ads.',
                'CPI: $1.20',
              ],
            },
            {
              header: 'App Store Optimization',
              cells: [
                'Keyword-optimized listings, A/B tested screenshots, preview videos. Conversion rate optimization.',
                'CVR: 35%',
              ],
            },
            {
              header: 'Performance Marketing',
              cells: [
                'UA campaigns across Meta, TikTok, Unity Ads. Lookalike audiences from soft-launch data.',
                'ROAS: 140% D30',
              ],
            },
            {
              header: 'Community & Discord',
              cells: [
                'Pre-launch Discord server, beta access, creator program. Build before you launch.',
                '50K pre-registrations',
              ],
            },
            {
              header: 'Cross-Promotion',
              cells: [
                'Strategic partnerships with complementary game studios. Shared audiences, shared growth.',
                '15% organic lift',
              ],
            },
            {
              header: 'Content Marketing',
              cells: [
                'Dev diaries, behind-the-scenes, art showcases. Build emotional connection before launch.',
                '500K impressions/mo',
              ],
            },
          ],
        },
        { type: 'heading', text: 'Launch Timeline' },
        {
          type: 'steps',
          items: [
            {
              title: 'Tease & Hype',
              meta: 'T-12 Weeks',
              points: ['Cinematic teaser trailer', 'Social media presence launch', 'Press kit distribution'],
            },
            {
              title: 'Community Building',
              meta: 'T-8 Weeks',
              points: ['Discord server launch', 'Creator beta access', 'Dev diary series start'],
            },
            {
              title: 'UA Ramp-Up',
              meta: 'T-4 Weeks',
              points: ['Performance ad campaigns', 'Influencer gameplay reveals', 'Pre-registration push'],
            },
            {
              title: 'Global Release',
              meta: 'Launch Day',
              points: ['App Store featuring push', 'Live launch event stream', '24hr community war event'],
            },
          ],
        },
        { type: 'heading', text: 'Community' },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'forum',
              title: 'Discord Community',
              meta: 'Target: 50K+ members',
              text: 'Moderated channels, developer AMAs, player feedback pipeline',
            },
            {
              icon: 'videocam',
              title: 'Creator Program',
              meta: 'Target: 200 creators at launch',
              text: 'Tiered partnership program with exclusive access, revenue share, and marketing support',
            },
            {
              icon: 'how_to_vote',
              title: 'Player Voice Program',
              meta: 'Target: 82% satisfaction',
              text: 'Monthly surveys, feature voting, and beta testing group — players shape the roadmap',
            },
          ],
        },
      ],
    },
    {
      key: 'data-and-takeaways',
      title: 'Data-Driven Decisions & Key Takeaways',
      icon: 'insights',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The bridge between audience research, product design, and marketing execution — every feature and campaign is traceable to persona data.',
          ],
        },
        { type: 'heading', text: 'How Data Informs Every Decision' },
        {
          type: 'layers',
          items: [
            {
              title: 'Research → Design',
              text: 'A finding about players, and the design it led to.',
              nodes: [
                'Players want progression → Multi-layered loot system',
                'Players uninstall aggressive apps → Ethical monetization',
                'Longer sessions w/ social → Guild system from day 1',
              ],
            },
            {
              title: 'Design → Marketing',
              text: 'A part of the game, and how it is marketed.',
              nodes: [
                'Skill-based PvP → Esports marketing angle',
                'Beautiful art style → Visual social media content',
                'Fair F2P model → “No P2W” positioning',
              ],
            },
            {
              title: 'Marketing → Growth',
              text: 'A channel or campaign, and the growth it is for.',
              nodes: [
                'Discord community → Organic WoM growth',
                'Influencer campaigns → Low-cost CPI acquisition',
                'Seasonal events → Lapsed player reactivation',
              ],
            },
          ],
        },
        { type: 'heading', text: 'Key Takeaways' },
        {
          type: 'list',
          items: [
            '**User-Centered.** Every mechanic, feature, and marketing channel traces back to a validated user need.',
            '**Data-Driven.** Quantitative metrics guide prioritization, with persona data and benchmarks as the evidence.',
            '**Strategic Alignment.** Design, development, and marketing operate as ==a unified system — not separate functions.==',
          ],
        },
      ],
    },
  ],
};

export default study;
