import type { StudyBlock } from '@/content/schema';

type BlockType = StudyBlock['type'];

export interface BlockSample {
  /** What the block is for. */
  purpose: string;
  /** One sample per form the block takes. */
  blocks: StudyBlock[];
}

/** Every block type once. A type added to the schema is a type error here until it has a sample. */
export const samples: Record<BlockType, BlockSample> = {
  prose: {
    purpose: 'Running text. The first paragraph of a study can be set as its lead.',
    blocks: [
      {
        type: 'prose',
        lead: true,
        paragraphs: [
          'A lead paragraph sets out **the problem** in one or two lines.',
          'A body paragraph follows at reading size. Text fields take two marks: **strong** and `code`.',
        ],
      },
    ],
  },
  heading: {
    purpose: 'A sub-heading inside a chapter.',
    blocks: [{ type: 'heading', text: 'What the interviews showed' }],
  },
  list: {
    purpose: 'Short points in no order.',
    blocks: [{ type: 'list', items: ['One search field', 'A source beside **every figure**', 'Alerts for a price or a headline'] }],
  },
  quote: {
    purpose: 'One sentence worth stopping at, with where it comes from.',
    blocks: [{ type: 'quote', text: 'I read three sources before I trust one number.', cite: 'Sample interview, week two' }],
  },
  note: {
    purpose: 'A labelled statement set apart from the text: a test scenario, a constraint.',
    blocks: [{ type: 'note', label: 'Scenario', text: 'Set a price alert in under a minute.' }],
  },
  code: {
    purpose: 'A short piece of code. A long line scrolls.',
    blocks: [
      {
        type: 'code',
        language: 'TSX',
        code: '<Button variant="primary" onClick={save}>\n  Save alert\n</Button>',
        caption: 'An optional caption.',
      },
    ],
  },
  features: {
    purpose: 'Short items: requirements, recommendations, deliverables. Three columns, or one row each.',
    blocks: [
      {
        type: 'features',
        columns: 3,
        items: [
          { icon: 'search', title: 'Search', meta: 'Week 1', text: 'One field for companies and people.', points: ['Recent searches', 'Suggestions'] },
          { icon: 'notifications', title: 'Alerts', text: 'A price or a headline.' },
          { icon: 'insights', title: 'Insights', text: 'Short, sourced, dated.' },
        ],
      },
    ],
  },
  chips: {
    purpose: 'Short labels on one line: focus areas, platforms.',
    blocks: [
      {
        type: 'chips',
        items: [
          { icon: 'laptop_windows', label: 'Web' },
          { icon: 'ios', label: 'iOS' },
          { icon: 'android', label: 'Android' },
        ],
      },
    ],
  },
  links: {
    purpose: 'Links to work outside the study: a repository, a tool, an article.',
    blocks: [
      {
        type: 'links',
        items: [
          { icon: 'article', title: 'Articles', text: 'A link inside the site.', href: '/en/blog/' },
          { icon: 'code', title: 'Repository', text: 'An external link opens in a new tab.', href: 'https://github.com/', external: true },
        ],
      },
    ],
  },
  personas: {
    purpose: 'The people a product is for. Facts, traits, needs, goals and pain points are all optional.',
    blocks: [
      {
        type: 'personas',
        labels: { needs: 'Needs', goals: 'Goals', painPoints: 'Pain points' },
        items: [
          {
            name: 'Sample persona',
            role: 'Product Designer',
            photo: '/images/portfolio/profile-img/alex-chen.jpg',
            quote: 'I check the market before the first meeting.',
            facts: [
              { label: 'City', value: 'Helsinki' },
              { label: 'Experience', value: '6 years' },
            ],
            needs: ['Fast answers', 'Sources'],
            goals: ['Decide before nine'],
            painPoints: ['Too many tools'],
          },
        ],
      },
    ],
  },
  steps: {
    purpose: 'An ordered sequence: a journey, a process, a roadmap.',
    blocks: [
      {
        type: 'steps',
        items: [
          { title: 'Discover', meta: 'Weeks 1–2', text: 'Interviews and a review.', points: ['Talk to analysts', 'Compare the tools they use'] },
          { title: 'Define', meta: 'Week 3', text: 'One flow at a time.' },
          { title: 'Deliver', points: ['Beta', 'Release'] },
        ],
      },
    ],
  },
  compare: {
    purpose: 'Two states side by side. The label of the second one is marked.',
    blocks: [
      {
        type: 'compare',
        before: { label: 'Before', title: 'Manual', points: ['Copying figures', 'Two tools'] },
        after: { label: 'After', title: 'Assisted', points: ['One view', 'Sources attached'] },
      },
    ],
  },
  standoff: {
    purpose: 'Two sides who wanted opposite things: what each held, and why.',
    blocks: [
      {
        type: 'standoff',
        caption: 'Two positions on one release',
        sides: [
          { name: 'QA Team', position: 'Demanded a delay', reason: 'Incomplete verification documentation' },
          { name: 'CTO', position: 'Pushed for release', reason: 'To maintain schedule commitments' },
        ],
      },
    ],
  },
  decisions: {
    purpose: 'Decisions as they were taken: what was open, what was chosen and why.',
    blocks: [
      {
        type: 'decisions',
        labels: { context: 'Context', options: 'Options', decision: 'Decision', consequence: 'Consequence' },
        items: [
          {
            title: 'Automated messages',
            status: 'Rejected',
            context: 'The team asked for messages that send themselves.',
            options: ['Send automatically', 'Draft for a person'],
            decision: 'A person approves every message.',
            consequence: 'Slower, and safe.',
          },
        ],
      },
    ],
  },
  layers: {
    purpose: 'The parts of a system, from the outside in: apps, services, data.',
    blocks: [
      {
        type: 'layers',
        items: [
          { title: 'Apps', text: 'What people use', nodes: ['iOS', 'Android', 'Web'] },
          { title: 'Services', nodes: ['Search', 'Alerts'] },
          { title: 'Data', nodes: ['Prices', 'Filings'] },
        ],
      },
    ],
  },
  metrics: {
    purpose: 'Figures. Each one names its source; estimated and illustrative figures carry a label.',
    blocks: [
      {
        type: 'metrics',
        items: [
          { value: '20 min', label: 'A measured figure', source: 'measured' },
          { value: '3×', label: 'An estimated figure', source: 'estimated' },
          { value: '95%', label: 'An illustrative figure', source: 'illustrative' },
        ],
      },
    ],
  },
  matrix: {
    purpose: 'A small table with a caption everyone can read.',
    blocks: [
      {
        type: 'matrix',
        caption: 'Who does what',
        columns: ['Role', 'Before', 'After'],
        rows: [
          { header: 'Agent', cells: ['Reads', 'Drafts'] },
          { header: 'Person', cells: ['Types', 'Approves'] },
        ],
        note: 'An optional note under the table.',
      },
    ],
  },
  shares: {
    purpose: 'Parts of a whole, as one bar and a list. Like a metric, it states its source.',
    blocks: [
      {
        type: 'shares',
        label: 'Sample budget',
        source: 'illustrative',
        items: [
          { label: 'Creators', value: 40, text: 'Short videos' },
          { label: 'Paid social', value: 30 },
          { label: 'Search', value: 20 },
          { label: 'Events', value: 10 },
        ],
      },
    ],
  },
  gallery: {
    purpose: 'Screenshots of the shipped product. Portrait shots sit four across, landscape shots two.',
    blocks: [
      {
        type: 'gallery',
        orientation: 'portrait',
        ratio: '1/2',
        items: [
          { src: '/images/portfolio/cue-masters/world-grand-club.jpg', alt: 'An eight-ball shot in The Grand Club: green cloth, dark wood and brass on a red carpet', caption: 'The Grand Club' },
          { src: '/images/portfolio/cue-masters/world-toon-town.jpg', alt: 'The same shot in Toon Town: striped bright green cloth, orange rails and a blue cartoon sky', caption: 'Toon Town' },
          { src: '/images/portfolio/cue-masters/world-neon-arcade.jpg', alt: 'The same shot in Neon Arcade: muted teal cloth with soft glowing rails on deep blue', caption: 'Neon Arcade' },
          { src: '/images/portfolio/cue-masters/world-pro-arena.jpg', alt: 'The same shot in Pro Arena: tournament green cloth with steel pockets and red trim', caption: 'Pro Arena' },
        ],
      },
      {
        type: 'gallery',
        orientation: 'landscape',
        ratio: '16/10',
        items: [
          { src: '/images/portfolio/cue-masters/tablet-snooker.jpg', alt: 'Snooker in Pro Arena on a tablet, with the controls moved to both sides of the table', caption: 'Snooker, tablet' },
          { src: '/images/portfolio/cue-masters/tablet-career.jpg', alt: 'The Grand Club career on a tablet: Helsinki, Stockholm and Copenhagen open, two cities locked', caption: 'Career, tablet' },
        ],
      },
    ],
  },
  stage: {
    purpose: 'The running prototypes of the project, in their device frames. Labels and notes are keyed by prototype id.',
    blocks: [
      {
        type: 'stage',
        intro: 'The prototypes of the Market Intelligence study.',
        labels: {
          'market-intelligence-ios': 'iOS Prototype',
          'market-intelligence-android': 'Android Prototype',
        },
        badges: {},
        notes: {
          'market-intelligence-ios': ['Price charts for several time spans'],
          'market-intelligence-android': ['Price alerts by ticker, direction and threshold'],
        },
      },
    ],
  },
  demo: {
    purpose: 'A working demo, by its id. The title is its heading and the intro says what to try.',
    blocks: [
      {
        type: 'demo',
        id: 'healthcare-simulator',
        title: 'The demo of the Healthcare Prioritization study',
        intro: 'Change a value and watch the order change.',
      },
    ],
  },
};

export const sampleGroups: { id: string; title: string; types: BlockType[] }[] = [
  { id: 'text', title: 'Text', types: ['prose', 'heading', 'list', 'quote', 'note', 'code'] },
  { id: 'items', title: 'Items', types: ['features', 'chips', 'links', 'personas'] },
  { id: 'process', title: 'Process', types: ['steps', 'compare', 'standoff', 'decisions', 'layers'] },
  { id: 'data', title: 'Data', types: ['metrics', 'matrix', 'shares'] },
  { id: 'media', title: 'Pictures and prototypes', types: ['gallery', 'stage', 'demo'] },
];
