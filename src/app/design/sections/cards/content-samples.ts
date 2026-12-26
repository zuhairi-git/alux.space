export const STATS = [
  { years: '10', title: 'Product Design', icon: 'palette' },
  { years: '8', title: 'Product Management', icon: 'group' },
  { years: '8', title: 'UX Research', icon: 'psychology' },
  { years: '5', title: 'Frontend Dev', icon: 'code' },
];

export const SKILLS = [
  { title: 'Team Leadership', desc: 'Leading cross-functional teams', icon: 'groups' },
  { title: 'Product Strategy', desc: 'Strategic planning and roadmapping', icon: 'lightbulb' },
  { title: 'Design & Prototyping', desc: 'Figma, Adobe CC, Design Systems', icon: 'palette' },
  { title: 'User Research', desc: 'Research and test management', icon: 'science' },
  { title: 'Development', desc: 'React, WordPress, HubSpot', icon: 'code' },
];

export const DOMAIN_CARDS = [
  {
    label: 'BlogCard',
    icon: 'article',
    desc: 'Article card with featured/standard/overlay view modes, tags, and read-time.',
    href: '/en/blog/',
    prop: 'viewMode="standard | overlay | featured"',
  },
  {
    label: 'PortfolioCard',
    icon: 'dashboard',
    desc: 'Case-study card with localized title and description, status badge, and tags.',
    href: '/en/portfolio/',
    prop: 'project={project}',
  },
  {
    label: 'AudioCard',
    icon: 'headphones',
    desc: 'Podcast/audio episode card with cover image, category, and language badges.',
    href: '/en/audio/',
    prop: 'variant="grid | list"',
  },
];
