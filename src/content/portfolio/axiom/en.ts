import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Axiom: ==AI-Native== Design System',
  subtitle:
    'Embedding AI into semantic token governance, automated WCAG 2.2 verification, and multi-script parity.',
  roles: ['AI Design System', 'WCAG 2.2 AA', 'Semantic Tokens', 'RTL'],
  facts: [
    { icon: 'palette', label: 'Core Primitives', value: '40+ Token-Pure Components' },
    { icon: 'accessibility_new', label: 'Role', value: 'Design System Lead & A11y Architect' },
    { icon: 'verified', label: 'Compliance target', value: 'WCAG 2.2 AA' },
    { icon: 'code', label: 'Enforcement', value: 'Custom ESLint AST Guardrails' },
  ],
  actions: {
    prototype: 'Try the inspector',
    designSystem: 'Design System',
  },
  chapters: [
    {
      key: 'erosion',
      title: 'How design systems erode',
      icon: 'trending_down',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Design systems rarely fail at launch; ==they erode over quarters== as naming drifts, raw hex values sneak into PRs, and accessibility gets deferred.',
            'Axiom embeds AI directly into the token and component pipeline—governing Alux Foundations 2.0 across Paper, Obsidian, and Cosmic themes.',
          ],
        },
        {
          type: 'matrix',
          caption: 'What erodes, and what holds it',
          columns: ['Erosion', 'What holds it in Axiom'],
          rows: [
            {
              header: 'Naming drifts',
              cells: ['Semantic tokens: a component asks for a role such as `var(--surface-1)`, not for a colour'],
            },
            {
              header: 'Raw hex values sneak into PRs',
              cells: ['A lint rule, `no-hardcoded-colors`, blocks them in CI'],
            },
            {
              header: 'Accessibility gets deferred',
              cells: ['WCAG 2.2 AA is measured on the rendered component'],
            },
          ],
        },
      ],
    },
    {
      key: 'workbench',
      title: 'Interactive Axiom Component & Accessibility Inspector',
      icon: 'token',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The inspector judges the components this site is built from, not samples made to pass. A failure it reports in the default condition is a real one.',
          ],
        },
        {
          type: 'demo',
          id: 'axiom-workbench',
          title: 'Axiom workbench',
          intro:
            'Choose a component and a condition. The component is rendered live, and the inspector measures what your browser drew. When a check fails, apply the proposed token change and watch it measure again.',
        },
      ],
    },
    {
      key: 'checks',
      title: 'What the inspector measures',
      icon: 'rule',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Every value is read from the rendered element. Where a surface is a gradient, each of its colours is checked and the lowest ratio counts.',
          ],
        },
        {
          type: 'matrix',
          caption: 'The checks and their limits',
          columns: ['Check', 'What is measured', 'Limit'],
          rows: [
            {
              header: 'Text contrast',
              cells: [
                'The text colour with its opacity, on the surface behind it',
                '4.5:1, or 3:1 for large text (WCAG 1.4.3)',
              ],
            },
            {
              header: 'Parts of the interface',
              cells: ['An icon or a field border against what is around it', '3:1 (WCAG 1.4.11)'],
            },
            {
              header: 'Colour vision',
              cells: [
                'The same pairs after a protanopia or deuteranopia filter',
                'The same ratios. WCAG does not ask for this one',
              ],
            },
            {
              header: 'Text at 200%',
              cells: [
                'The width of the content against the width of its box',
                'Nothing is lost or cut off (WCAG 1.4.4)',
              ],
            },
            {
              header: 'Target size',
              cells: ['The bounding box of the control', '24 × 24 px (WCAG 2.5.8)'],
            },
          ],
        },
      ],
    },
    {
      key: 'remediation',
      title: 'From a failed check to a token change',
      icon: 'build',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['A failed check ends in a proposal that can be read as a diff: the token, its old value and its new one.'],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Name the token',
              text: 'The measured colour is compared with the tokens the component uses, so the repair is made where the colour is defined.',
            },
            {
              title: 'Step the colour',
              text: 'It moves toward the strongest colour on its side of the surface, one percent at a time.',
            },
            {
              title: 'Stop at the target',
              text: 'The first value that meets the ratio is the proposal, so the colour changes no more than it has to.',
            },
            {
              title: 'Apply it and measure again',
              text: 'The new value goes into the preview as a token, and the inspector reads the component once more.',
            },
          ],
        },
      ],
    },
    {
      key: 'governance',
      title: 'AI-Assisted System Governance Pipeline',
      icon: 'account_tree',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The pipeline covers four layers. A theme gives each token its value, a component refers only to tokens, and the lint rules keep raw values and raw elements out.',
          ],
        },
        {
          type: 'layers',
          items: [
            { title: 'Themes', text: 'One set of names, a value in each theme', nodes: ['Paper', 'Obsidian', 'Cosmic'] },
            {
              title: 'Semantic tokens',
              text: 'Named by role',
              nodes: ['--foreground', '--muted-foreground', '--surface-1', '--color-success'],
            },
            {
              title: 'Components',
              text: 'The five on the workbench',
              nodes: ['Button', 'Card', 'Input', 'Alert', 'Dialog'],
            },
            { title: 'Lint rules', text: 'Run in CI', nodes: ['no-hardcoded-colors', 'no-raw-html-elements'] },
          ],
        },
      ],
    },
    {
      key: 'guardrails',
      title: 'Guardrails outside the workbench',
      icon: 'verified',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Some problems are ==settled before anyone has to inspect them==: in CI, or by the browser itself.'],
        },
        {
          type: 'features',
          items: [
            {
              icon: 'code',
              title: 'AST lint guardrail',
              text: '`no-hardcoded-colors` & `no-raw-html-elements` block non-tokenized UI in CI.',
            },
            {
              icon: 'translate',
              title: 'Optical & RTL adaptation',
              text: 'Logical properties (`ps-`, `pe-`, `start-`, `end-`) and directional icon mirroring adapt zero-JS on `<html dir="rtl">`.',
            },
          ],
        },
        {
          type: 'links',
          items: [
            {
              icon: 'design_services',
              title: 'Open Full Alux Design System Studio',
              text: 'Every token, component and typeface behind this study.',
              href: '/design/',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
