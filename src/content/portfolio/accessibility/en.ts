import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==Inclusive== Design System',
  subtitle: 'Accessibility-First Design Philosophy',
  roles: ['Scalable Design System', 'WCAG 2.2 AA', 'ARIA 1.2'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Scalable Design System' },
    { icon: 'schedule', label: 'Timeline', value: '6 Months (Ongoing)' },
    { icon: 'rule', label: 'Standards', value: 'Designed against WCAG 2.2 AA and ARIA 1.2' },
    { icon: 'badge', label: 'My Role', value: 'Design System Lead & Accessibility Expert' },
  ],
  actions: {
    prototype: 'Try the audit',
    designSystem: 'Design System',
  },
  chapters: [
    {
      key: 'overview',
      title: 'Overview',
      icon: 'visibility',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Building the future of inclusive digital products—from research to implementation. This system powers applications used by millions, and its aim is that ==no one is left behind.==',
          ],
        },
        {
          type: 'compare',
          before: {
            label: 'The Problem',
            text: 'Most design systems treat accessibility as an afterthought. We wanted to build one where inclusion is the foundation.',
          },
          after: {
            label: 'Our Solution',
            text: 'An accessibility-first design system that makes creating inclusive products effortless for any team.',
          },
        },
        {
          type: 'quote',
          text: 'If we build accessibility into the core of our design system, teams will naturally create more inclusive products.',
          cite: 'Our Hypothesis',
        },
        { type: 'heading', text: 'Objectives' },
        {
          type: 'list',
          items: [
            'Build accessibility into the foundation',
            'Create intuitive, inclusive interfaces',
            'Design against WCAG 2.2 AA, with AAA contrast as the target',
            'Enable seamless developer adoption',
            'Support multilingual experiences',
          ],
        },
      ],
    },
    {
      key: 'process',
      title: 'My Design Process',
      icon: 'route',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'My design model is the **Double Diamond**. The first diamond is problem discovery, the second is solution creation, and each one opens up before it narrows down.',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Discover',
              meta: 'Problem Discovery · Divergent',
              text: 'Research user needs, accessibility challenges, and current limitations in design systems.',
            },
            {
              title: 'Define',
              meta: 'Problem Discovery · Convergent',
              text: 'Synthesize insights into clear accessibility requirements and design principles.',
            },
            {
              title: 'Develop',
              meta: 'Solution Creation · Divergent',
              text: 'Create accessible components, test with users, and iterate based on feedback.',
            },
            {
              title: 'Deliver',
              meta: 'Solution Creation · Convergent',
              text: 'Launch the design system with comprehensive documentation and training.',
            },
          ],
        },
      ],
    },
    {
      key: 'research',
      title: 'Research Insights',
      icon: 'science',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Two personas stand for the people who work with the system: a frontend developer and a product designer.'],
        },
        { type: 'heading', text: 'User Personas' },
        {
          type: 'personas',
          labels: { traits: 'Traits', needs: 'Needs', goals: 'Goals', painPoints: 'Pain Points' },
          items: [
            {
              name: 'Sarah M.',
              role: 'Frontend Developer',
              photo: '/images/portfolio/profile-img/sara-m.jpg',
              traits: ['Accessibility-focused', 'Detail-oriented'],
              needs: ['Clear implementation guides', 'Automated testing tools'],
              goals: ['Build inclusive interfaces', 'Meet compliance standards'],
              painPoints: ['Complex accessibility rules', 'Lack of clear guidelines'],
            },
            {
              name: 'Alex Chen',
              role: 'Product Designer',
              photo: '/images/portfolio/profile-img/alex-chen.jpg',
              traits: ['User-centered', 'Quality-driven'],
              needs: ['Accessible design patterns', 'Cross-platform consistency'],
              goals: ['Create universal designs', 'Streamline design process'],
              painPoints: ['Accessibility knowledge gaps', 'Time constraints'],
            },
          ],
        },
        { type: 'heading', text: 'Participant Feedback' },
        {
          type: 'metrics',
          items: [
            { value: '92%', label: 'Accessibility Value', source: 'illustrative' },
            { value: '88%', label: 'Usability Score', source: 'illustrative' },
            { value: '95%', label: 'Inclusion Approval', source: 'illustrative' },
          ],
        },
        { type: 'heading', text: 'Key Recommendations' },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'label',
              title: 'Enhanced Accessibility',
              text: 'Comprehensive ARIA labeling and semantic structure',
            },
            {
              icon: 'tab',
              title: 'Keyboard Navigation',
              text: 'Full keyboard support with visible focus indicators',
            },
            {
              icon: 'contrast',
              title: 'Color Contrast',
              text: 'AAA-level contrast ratios across all themes',
            },
          ],
        },
      ],
    },
    {
      key: 'principles',
      title: 'Principles and Requirements',
      icon: 'checklist',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Three core principles guide the system, and four requirements put them into practice.'],
        },
        { type: 'heading', text: 'Core Principles' },
        {
          type: 'list',
          items: [
            '**Universal Access:** Every component works for everyone',
            '**Seamless Integration:** Accessibility built into the system, not bolted on',
            '**Developer-Friendly:** Easy to implement, hard to break',
          ],
        },
        { type: 'heading', text: 'System Requirements' },
        {
          type: 'features',
          items: [
            {
              icon: 'public',
              title: 'Universal Design Principles',
              text: 'Every component works for all users regardless of ability',
            },
            {
              icon: 'code',
              title: 'Developer Experience',
              text: 'Simple integration with comprehensive documentation',
            },
            {
              icon: 'bug_report',
              title: 'Testing & Validation',
              text: 'Automated accessibility testing and validation tools',
            },
            {
              icon: 'translate',
              title: 'Multi-language Support',
              text: 'RTL support and internationalization capabilities',
            },
          ],
        },
      ],
    },
    {
      key: 'audit',
      title: 'Testing and Audit',
      icon: 'fact_check',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'User testing follows one scenario, without a mouse. Automated testing looks at the same components from the other side, in the markup and the styles.',
          ],
        },
        {
          type: 'note',
          label: 'Test Scenario',
          text: 'Navigate and interact with components using only keyboard and screen reader',
        },
        { type: 'heading', text: 'Focus Areas' },
        {
          type: 'chips',
          items: [
            { icon: 'ads_click', label: 'Usability' },
            { icon: 'accessibility', label: 'Accessibility' },
            { icon: 'speed', label: 'Performance' },
            { icon: 'rule', label: 'Consistency' },
          ],
        },
        {
          type: 'demo',
          id: 'accessibility-audit',
          title: 'Accessibility audit sandbox',
          intro:
            'This booking card has six common faults. The audit measures the card as your browser shows it, in the theme you are using. Switch on a fix, and the card changes and is measured again.',
        },
      ],
    },
    {
      key: 'system',
      title: 'Design System',
      icon: 'design_services',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Our adaptive color system is built to hold its contrast ratios across all themes. Spacing and components rest on the same foundation.',
          ],
        },
        { type: 'heading', text: 'Colors That Work for Everyone' },
        {
          type: 'note',
          label: 'Contrast target',
          text: 'WCAG AAA (7:1 contrast ratio) for all color combinations, in every theme',
        },
        { type: 'heading', text: 'Core System Features' },
        {
          type: 'layers',
          items: [
            {
              title: 'Accessibility-First Components',
              text: 'Proper focus states, keyboard navigation and semantic markup',
              nodes: ['Buttons', 'Tabs', 'Accordions'],
            },
            {
              title: 'Adaptive Color System',
              text: 'Three carefully crafted themes, designed for WCAG AAA contrast ratios',
              nodes: ['Light Theme', 'Dark Theme', 'Colorful Theme'],
            },
            {
              title: 'Harmonious Spacing',
              text: '4px grid system with touch targets sized for accessibility',
              nodes: ['4px grid', 'Touch targets'],
            },
          ],
        },
      ],
    },
    {
      key: 'implementation',
      title: 'Implementation',
      icon: 'code',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Three technical standards ==apply to every component.=='],
        },
        {
          type: 'list',
          items: [
            'Semantic HTML structure',
            'Comprehensive ARIA labeling',
            'Complete keyboard interaction',
          ],
        },
        { type: 'heading', text: 'Headless UI Integration' },
        {
          type: 'prose',
          paragraphs: ['Built on Headless UI for proven accessibility patterns.'],
        },
        {
          type: 'code',
          language: 'TSX',
          code: "import { Menu } from '@headlessui/react'\nimport { ChevronDownIcon } from '@heroicons/react/20/solid'",
        },
        { type: 'heading', text: 'Automated Testing' },
        {
          type: 'prose',
          paragraphs: ['CI/CD integration with axe-core for continuous accessibility monitoring.'],
        },
        { type: 'code', language: 'Shell', code: 'npm run test:a11y' },
      ],
    },
  ],
};

export default study;
