import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'AI-Powered ==Market Intelligence==',
  subtitle: 'Mobile-First Enterprise App Design',
  roles: ['Mobile UX/UI Design', 'Product Manager & Designer'],
  facts: [
    { icon: 'devices', label: 'Project Type', value: 'Mobile UX/UI Design' },
    { icon: 'task_alt', label: 'Status', value: 'Interactive prototypes running, native apps planned' },
    { icon: 'memory', label: 'Key Features', value: 'Conversational AI, Real-time Alerts, Streaming UX' },
    { icon: 'person', label: 'My Role', value: 'Product Manager & Designer' },
  ],
  actions: {
    prototype: 'Play prototype',
    designSystem: 'Design System',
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
            'Designing the future of market research—a mobile application delivering conversational AI search, ==source-grounded summaries==, and personalized intelligence for enterprise users.',
            'The design can be tried today in two interactive prototypes, one for iOS and one for Android. In them the app goes by the name **Meridian**. The native apps are still planned.',
          ],
        },
        {
          type: 'compare',
          before: {
            label: 'The Challenge',
            text: 'Enterprise users need rapid, trustworthy, and actionable insights from dense financial content like earnings calls, filings, and research while on the move, but traditional apps struggle to provide meaningful summaries on small screens.',
          },
          after: {
            label: 'Our Solution',
            text: 'A mobile-first application combining the power of an AI assistant with the rigor of enterprise data, offering source-grounded summaries and natural conversational search that builds trust over time.',
          },
        },
        { type: 'heading', text: 'Core Objectives' },
        {
          type: 'list',
          items: [
            'Design an intuitive conversational AI search experience',
            'Ensure absolute trust via source-grounded outputs',
            'Deliver personalized, real-time intelligence feeds',
            'Optimize rendering of dense financial data for mobile',
            'Enforce enterprise-grade security and compliance',
          ],
        },
      ],
    },
    {
      key: 'rationale',
      title: 'Strategic Design Rationale',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The task was translating high-density desktop financial data into a low-friction, high-trust mobile experience. Three choices follow from it.',
          ],
        },
        {
          type: 'decisions',
          labels: { context: 'The problem', options: 'Options', decision: 'The choice', consequence: 'Intended effect' },
          items: [
            {
              title: 'Conversational AI vs. Traditional Filters',
              context: 'Navigating complex menus or sifting through search results is slow on a small screen.',
              options: ['Traditional filters', 'Conversational AI'],
              decision: 'Users can simply ask natural language questions.',
              consequence: 'Reduces time-to-insight.',
            },
            {
              title: 'Strict Source-Grounded Outputs',
              context: 'Enterprise users need trustworthy insights, and AI can hallucinate.',
              options: ['Raw AI generation', 'Source-grounded outputs'],
              decision:
                'Prioritizes trust mechanisms over raw AI generation. Every response includes inline citations and source previews.',
              consequence: 'Users can instantly verify the exact earnings call or filing.',
            },
            {
              title: 'Proactive “Smart Event” Alerts',
              context: 'Market-moving events occur while users are on the move.',
              options: ['A “pull” model: users go and look', 'A “push” model: the insight comes to them'],
              decision:
                'Moves from a “pull” to a “push” model using OS-native features. Synthesized, actionable insights are pushed to the lock screen.',
              consequence: 'Insights arrive the moment market-moving events occur.',
            },
          ],
        },
      ],
    },
    {
      key: 'prototypes',
      title: 'Interactive Prototypes',
      blocks: [
        {
          type: 'stage',
          intro:
            'Explore the interactive prototypes built for this platform — each designed to follow native design guidelines for their target platform. On screen the app is called Meridian.',
          labels: {
            'market-intelligence-ios': 'iOS Prototype',
            'market-intelligence-android': 'Android Prototype',
          },
          badges: {
            'market-intelligence-ios': 'iOS 26 Liquid Glass',
            'market-intelligence-android': 'Android 16 M3 Expressive',
          },
          notes: {
            'market-intelligence-ios': [
              'Scrubbable multi-timeframe area & sparkline charts with tabular monospace pricing',
              'Source-grounded AI Copilot attaching 10-Q filing & earnings transcript citations',
              'iOS 26 Liquid Glass floating capsule tab bar & ticker sheets',
            ],
            'market-intelligence-android': [
              'Material 3 Expressive high-contrast tonal containers for rapid financial scanning',
              'Stadium pill bottom navigation & expressive spring sheet physics',
              'Price alert builder: choose a ticker, a direction and a threshold',
            ],
          },
        },
        {
          type: 'matrix',
          caption: 'Core User Flows',
          columns: ['Flow', 'Screen', 'What you can try'],
          rows: [
            {
              header: 'AI Search & Conversational Query',
              cells: [
                'Copilot',
                'Ask in your own words or pick a suggested question. Each answer lists its sources and a confidence figure.',
              ],
            },
            {
              header: 'AI Summary Card & Transcripts',
              cells: [
                'Home',
                'The morning briefing sums up the day. Its follow-up question opens Copilot, which cites earnings call transcripts among its sources.',
              ],
            },
            {
              header: 'Personalized Intelligence Feed',
              cells: ['Home', 'Your portfolio, your watchlist and the day’s movers.'],
            },
            {
              header: 'Company Deep Dive Dashboard',
              cells: [
                'Any\u00A0ticker',
                'The price over five ranges, key figures, analyst consensus and a short AI insight.',
              ],
            },
            {
              header: 'Alerts & Notification System',
              cells: ['Alerts', 'Market alerts marked by urgency, and price alerts you set yourself.'],
            },
          ],
          note: 'The prototypes run on sample data. Copilot picks its answers from a prepared set, so nothing in them is generated live or taken from the market.',
        },
      ],
    },
    {
      key: 'functionality',
      title: 'Core App Functionality',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'A suite of tools designed to provide actionable intelligence at your fingertips, anytime, anywhere. This is what the product is meant to do; the implementation plan says how much of it runs today.',
          ],
        },
        {
          type: 'features',
          items: [
            {
              icon: 'forum',
              title: 'Conversational AI Search',
              text: 'Ask complex market questions in natural language and receive detailed, source-grounded answers.',
            },
            {
              icon: 'insights',
              title: 'Real-Time Sentiment Analysis',
              text: 'Monitor market sentiment with AI-driven analysis of news, earnings calls, and financial reports as they happen.',
            },
            {
              icon: 'notifications_active',
              title: 'Smart Event Alerts',
              text: 'Set custom triggers for portfolio-relevant events and receive push notifications the moment they occur.',
            },
            {
              icon: 'headphones',
              title: 'Automated Briefings',
              text: 'Start your day with summaries covering the most impactful events tailored to your watchlists, as short text snippets or as generated audio, enabling hands-free consumption during commutes.',
            },
          ],
        },
        {
          type: 'shares',
          label: 'Example of a sentiment reading',
          source: 'illustrative',
          items: [
            { label: 'Bullish', value: 72 },
            { label: 'Neutral', value: 18 },
            { label: 'Bearish', value: 10 },
          ],
        },
      ],
    },
    {
      key: 'platforms',
      title: 'UX & Platform Patterns',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'One product follows the conventions of two platforms. The iOS version is designed to the iOS 26 Human Interface Guidelines, the Android version to Material You on Android 16.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Two platforms, side by side',
          columns: ['Pattern', 'iOS 26 Best Practices', 'Android 16 Features'],
          rows: [
            { header: 'Layout', cells: ['Large titles', 'Edge-to-edge layouts and foldable layouts'] },
            {
              header: 'Navigation',
              cells: ['Native tab bar navigation and context-aware toolbars', 'Pill navigation and predictive back navigation'],
            },
            { header: 'Sheets', cells: ['Native bottom sheets', 'Modal bottom sheets'] },
            {
              header: 'Color and surfaces',
              cells: ['Frosted glass vibrancy and system colors', 'Material dynamic color and rounded containers'],
            },
            { header: 'Type and icons', cells: ['Dynamic Type support', 'Material Symbols'] },
            { header: 'Feel', cells: ['Advanced haptics', 'Expressive spring sheet physics'] },
            { header: 'Alerts', cells: ['Live Activities', 'Notification channels'] },
          ],
          note: 'Haptics, dynamic color, foldable layouts, predictive back, Material Symbols, Live Activities and notification channels belong to the planned native apps. The prototypes run in a browser and do not show them.',
        },
      ],
    },
    {
      key: 'trust',
      title: 'Design System & Trust',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The apps are planned with the native iOS (SwiftUI) and Android (Jetpack Compose) frameworks, to ensure rapid, highly customizable styling while sharing a core component architecture and design tokens. The prototypes that run today are built for the web with React and Tailwind CSS.',
          ],
        },
        {
          type: 'layers',
          items: [
            {
              title: 'AI Interaction Patterns',
              text: 'What the user sees in an answer',
              nodes: [
                'Streaming responses',
                'Inline citation references',
                'Confidence indicators',
                'Clear boundaries between AI and original source text',
              ],
            },
            {
              title: 'Trust Mechanisms',
              text: 'To mitigate AI hallucination',
              nodes: ['Mandatory citation layer', 'Source preview drawers', 'Timestamping', 'Expandable reasoning'],
            },
            {
              title: 'Shared Core',
              text: 'The same on both platforms',
              nodes: ['Core component architecture', 'Design tokens'],
            },
            {
              title: 'Native Frameworks',
              text: 'Rapid, highly customizable styling',
              nodes: ['SwiftUI on iOS', 'Jetpack Compose on Android'],
            },
          ],
        },
        { type: 'heading', text: 'Latency Strategy' },
        {
          type: 'prose',
          paragraphs: [
            'AI wait times are addressed with streaming token rendering, progressive skeleton UI, and informative status indicators. Streaming token rendering combined with platform-native components is meant to make the AI generation feel fast and premium on both iOS and Android.',
            'When Copilot answers in the prototypes, three things appear:',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'A status line',
              text: 'It stays above the answer while it is being written and says how many documents are being read.',
            },
            {
              title: 'Streaming text',
              text: 'The answer appears as it is written, and it can be stopped at any point.',
            },
            {
              title: 'The sources',
              text: 'Under the finished answer come the confidence figure, the number of documents read and each source with a short excerpt.',
            },
          ],
        },
      ],
    },
    {
      key: 'plan',
      title: 'Implementation Plan',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Two interactive prototypes run today, one for iOS 26 and one for Android 16. The native apps, live market data and the AI that writes the answers are planned.',
          ],
        },
        {
          type: 'matrix',
          caption: 'What runs today and what is planned',
          columns: ['Area', 'In the prototypes', 'Planned'],
          rows: [
            {
              header: 'Search',
              cells: [
                'Copilot replies from a prepared set of answers',
                'Conversational AI search over earnings calls, filings, and research',
              ],
            },
            {
              header: 'Source grounding',
              cells: [
                'Sources listed under each answer with a short excerpt and a confidence figure',
                'Inline citations, source preview drawers, and expandable reasoning',
              ],
            },
            {
              header: 'Alerts',
              cells: [
                'Market alerts marked by urgency, and price alerts with a threshold',
                'Smart event alerts pushed to the lock screen',
              ],
            },
            {
              header: 'Briefings',
              cells: ['A written morning briefing', 'Personalized daily briefings as text or generated audio'],
            },
            {
              header: 'Sentiment',
              cells: ['Sample sentiment figures', 'Real-time analysis of news, earnings calls, and financial reports'],
            },
            {
              header: 'Platforms',
              cells: [
                'iOS 26 and Android 16 designs, running in the browser',
                'Native apps in SwiftUI and Jetpack Compose',
              ],
            },
            {
              header: 'Security',
              cells: ['Not part of the prototypes', 'Enterprise-grade security and compliance'],
            },
          ],
        },
        { type: 'heading', text: 'Success Metrics Framework' },
        {
          type: 'prose',
          paragraphs: ['These figures are ==targets for the launch plan, not results.== None of them has been measured.'],
        },
        {
          type: 'metrics',
          items: [
            { value: '78%', label: 'Target: users making first query', source: 'estimated' },
            { value: '92%', label: 'Target: citation click-through rate', source: 'estimated' },
            { value: '65%', label: 'Target: daily queries & alert interactions', source: 'estimated' },
            { value: '85%', label: 'Target: weekly active users', source: 'estimated' },
          ],
        },
      ],
    },
  ],
};

export default study;
