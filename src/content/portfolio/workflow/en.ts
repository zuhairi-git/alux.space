import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==Workflow== Platform',
  subtitle: 'AI-powered collaboration platform for teams',
  roles: ['Product Designer', 'AI/UX Strategist', 'User Research', 'Prototyping', 'Analytics'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Landing Page, Web & Mobile Platform, AI-Powered Admin Portal' },
    { icon: 'schedule', label: 'Timeline', value: '18 Weeks' },
    { icon: 'build', label: 'Tools', value: 'Next.js, Figma, FigJam, Maze' },
    { icon: 'groups', label: 'Roles', value: 'Product Designer, AI/UX Strategist, User Research, Prototyping, Analytics' },
  ],
  actions: {
    prototype: 'Play prototype',
    designSystem: 'Design System',
  },
  chapters: [
    {
      key: 'objectives',
      title: 'Objectives',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'An AI-powered platform designed to ==streamline team collaboration== through intelligent workspaces, an AI copilot assistant, and real-time activity tracking — built for seamless experiences across iOS, Android, and a dedicated admin portal.',
          ],
        },
        {
          type: 'list',
          items: [
            'Integrate AI Copilot for intelligent workspace assistance',
            'Enable real-time team collaboration across workspaces',
            'Provide actionable AI-driven insights and analytics',
            'Support cross-platform consistency (iOS, Android, Web Admin)',
            'Ensure accessible, mobile-first responsive design',
          ],
        },
      ],
    },
    {
      key: 'personas',
      title: 'User Personas',
      blocks: [
        {
          type: 'personas',
          labels: { traits: 'Traits', needs: 'Needs', goals: 'Goals', painPoints: 'Pain Points' },
          items: [
            {
              name: 'Sara K.',
              role: 'Senior Product Designer',
              photo: '/images/portfolio/profile-img/sara-k.jpg',
              traits: ['Tech-savvy', 'Design-focused'],
              needs: ['AI-assisted reviews', 'Design system tools'],
              goals: ['Streamline design handoff', 'Leverage AI for accessibility audits'],
              painPoints: ['Scattered feedback channels', 'Manual review processes'],
            },
            {
              name: 'James L.',
              role: 'Engineering Team Lead',
              photo: '/images/portfolio/profile-img/james-l.jpg',
              traits: ['Results-driven', 'Data-oriented'],
              needs: ['Sprint metrics', 'Workspace coordination'],
              goals: ['Improve team velocity', 'Reduce meeting overhead'],
              painPoints: ['Context switching between tools', 'Delayed approvals'],
            },
          ],
        },
      ],
    },
    {
      key: 'research',
      title: 'Research Insights',
      blocks: [
        { type: 'heading', text: 'Platform Metrics' },
        {
          type: 'metrics',
          items: [
            { value: '92%', label: 'AI Copilot Adoption', source: 'illustrative' },
            { value: '88%', label: 'Workspace Engagement', source: 'illustrative' },
            { value: '95%', label: 'Cross-Platform Consistency', source: 'illustrative' },
            { value: '89%', label: 'Task Completion Rate', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'Key Recommendations' },
        {
          type: 'features',
          items: [
            {
              icon: 'auto_awesome',
              title: 'AI-Powered Insights',
              text: 'Leverage AI copilot to surface actionable sprint and design review insights',
            },
            {
              icon: 'notifications_active',
              title: 'Smart Notifications',
              text: 'AI-prioritized alerts based on workspace activity and deadlines',
            },
            {
              icon: 'devices',
              title: 'Cross-Platform Sync',
              text: 'Seamless workspace continuity across iOS, Android, and Admin Portal',
            },
          ],
        },
      ],
    },
    {
      key: 'prototypes',
      title: 'Live Prototypes',
      blocks: [
        {
          type: 'stage',
          intro:
            'Explore the interactive prototypes built for this platform — each designed to follow native design guidelines for their target platform.',
          labels: {
            'workflow-portal': 'Collaboration Portal',
            'workflow-ios': 'iOS Prototype',
            'workflow-android': 'Android Prototype',
          },
          badges: {
            'workflow-portal': 'Desktop Workspace',
            'workflow-ios': 'iOS 26 Liquid Glass',
            'workflow-android': 'Android 16 M3 Expressive',
          },
          notes: {
            'workflow-portal': [
              '3-zone Linear-inspired workspace with collapsible rail & docked Copilot',
              'Interactive KPI telemetry, sortable workspace/user tables & alert rule builder',
              'Cmd/Ctrl + K omnibar and URL-synced section state',
            ],
            'workflow-ios': [
              'Floating Liquid Glass capsule tab bar with specular lens highlight',
              'AI Morning Briefing with one-tap overdue review triage',
              'Multi-turn workspace Copilot with inline document citations',
            ],
            'workflow-android': [
              'Material 3 Expressive tonal container hierarchy without muddy blur',
              'M3 Navigation Bar with 64×32 stadium active pill & tactile springs',
              'Consistent cross-platform workspace & notification triage state',
            ],
          },
        },
      ],
    },
    {
      key: 'requirements',
      title: 'Product Requirements',
      blocks: [
        {
          type: 'features',
          items: [
            {
              icon: 'auto_awesome',
              title: 'AI Copilot',
              text: 'Context-aware AI assistant for workspace queries and sprint status',
            },
            {
              icon: 'workspaces',
              title: 'Smart Workspaces',
              text: 'Organized collaboration spaces with real-time activity tracking',
            },
            {
              icon: 'notifications_active',
              title: 'Intelligent Alerts',
              text: 'AI-prioritized notifications based on urgency and context',
            },
            {
              icon: 'analytics',
              title: 'Usage Analytics',
              text: 'Comprehensive platform analytics with engagement insights',
            },
          ],
        },
        { type: 'heading', text: 'User Testing' },
        {
          type: 'note',
          label: 'Test Scenario',
          text: 'Collaborate on a design review using AI Copilot assistance',
        },
        { type: 'heading', text: 'Focus Areas' },
        {
          type: 'chips',
          items: [
            { icon: 'auto_awesome', label: 'AI Integration' },
            { icon: 'devices', label: 'Cross-Platform' },
            { icon: 'accessibility', label: 'Accessibility' },
            { icon: 'groups', label: 'Real-Time Collab' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      title: 'Delivery Phase',
      blocks: [
        {
          type: 'features',
          items: [
            {
              icon: 'devices',
              title: 'AI-Powered Prototypes',
              text: 'Interactive AI-powered prototypes for iOS, Android, and Admin portal with copilot integration',
            },
            {
              icon: 'reviews',
              title: 'Design Reviews',
              text: 'AI-assisted design review workflows with structured feedback sessions across stakeholders',
            },
            {
              icon: 'verified',
              title: 'Quality Assurance',
              text: 'Cross-platform testing across mobile and admin to ensure ==consistent AI copilot experience==',
            },
            {
              icon: 'folder',
              title: 'Documentation',
              text: 'Comprehensive platform docs including AI copilot behavior specifications and integration guides',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
