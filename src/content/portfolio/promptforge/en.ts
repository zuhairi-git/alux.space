import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==PromptForge== Desktop Studio',
  subtitle: 'Turning structured product prompts directly into tokenized, accessible UI specifications.',
  roles: ['Desktop Workbench', 'AI Design Tooling', 'Design Tokens'],
  facts: [
    { icon: 'laptop_windows', label: 'Product Type', value: 'Desktop AI Design Workbench' },
    { icon: 'auto_awesome', label: 'Role', value: 'Lead Designer & AI Architect' },
    { icon: 'devices', label: 'Target OS', value: 'iOS 26, Android 16, Desktop Web' },
    { icon: 'verified', label: 'Output Contract', value: 'Token-Bound + WCAG 2.2 AA' },
  ],
  actions: {
    prototype: 'Try the studio',
  },
  chapters: [
    {
      key: 'constraints',
      title: 'Why Token-Constrained Generation Wins',
      icon: 'lightbulb',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Unconstrained AI UI generators output throwaway screenshots with hardcoded hex colors and broken accessibility. PromptForge ==constrains generation to your semantic design-system tokens==, target OS conventions, and WCAG 2.2 AA rules.',
          ],
        },
        {
          type: 'compare',
          before: {
            label: 'Unconstrained',
            title: 'A picture of an interface',
            points: [
              'A screenshot has to be rebuilt before anyone can use it',
              'A hex value matches no token, so every theme needs its own repaint',
              'Accessibility is left to whoever does the rebuilding',
            ],
          },
          after: {
            label: 'Constrained',
            title: 'A specification of an interface',
            points: [
              'A specification can be read, copied and built from',
              'A semantic token follows the theme by itself',
              'Platform conventions and WCAG rules apply before anything is drawn',
            ],
          },
        },
        {
          type: 'prose',
          paragraphs: [
            'Tokens, platform conventions and WCAG criteria have one thing in common: a rule can check each of them. That makes the output something a team can verify. The claim behind the project is that this also shortens the way from concept to prototype.',
          ],
        },
        {
          type: 'metrics',
          items: [{ value: '−60%', label: 'Concept cycle time, from concept to prototype', source: 'illustrative' }],
        },
      ],
    },
    {
      key: 'studio',
      title: 'Live PromptForge Desktop Workbench',
      icon: 'auto_awesome',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The studio is a split pane. The left side takes a structured brief. The right side shows the screen that brief produces, with the prompt, the design tokens and the accessibility audit behind it.',
          ],
        },
        {
          type: 'demo',
          id: 'promptforge-canvas',
          title: 'PromptForge Studio',
          intro:
            'Start from a preset, or describe a screen in your own words. Then change the platform, the density, the tone or a guardrail, and see what the preview and the audit make of it.',
        },
      ],
    },
    {
      key: 'structured-prompt',
      title: 'The Structured Prompt',
      icon: 'edit_document',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'An empty prompt box leaves every open question to the generator. PromptForge asks the questions itself, in a fixed order, so whatever shapes the screen is written down before the screen exists.',
          ],
        },
        {
          type: 'steps',
          items: [
            {
              title: 'Preset brief',
              text: 'Three scenarios to start from. A preset fills in every field below it, and every field can still be changed.',
            },
            {
              title: 'Product intent prompt',
              text: 'A sentence about the screen. The studio looks for words it knows, picks the intent they point to, and shows which words decided it.',
            },
            {
              title: 'Target OS',
              text: 'iOS 26 Glass, Android 16 M3 or Desktop Web. The platform sets the corners, the shape of the controls and the place of the actions.',
            },
            {
              title: 'Density',
              text: 'Spacious or compact. Density sets the spacing and the height of everything that can be pressed.',
            },
            {
              title: 'Tone',
              text: 'Neutral, calm or brief. Tone changes the words and leaves the layout alone.',
            },
            {
              title: 'Guardrails',
              text: 'Rules that win over the other choices.',
              points: [
                'A minimum target size, even on a compact screen',
                'Text contrast at level AA',
                'A status that never depends on color alone',
                'A confirmation before anything that cannot be undone',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'one-spec',
      title: 'One Spec, Four Views',
      icon: 'layers',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The brief becomes one specification, and every view on the right is read from it. The preview takes its corners and spacing from the same values the JSON lists, so the two cannot drift apart.',
          ],
        },
        {
          type: 'layers',
          items: [
            {
              title: 'Brief',
              text: 'What you choose',
              nodes: ['Intent', 'Platform', 'Density', 'Tone', 'Guardrails'],
            },
            {
              title: 'Token-bound specification',
              text: 'What the rules make of it',
              nodes: ['Semantic tokens', 'Corner radii', 'Target sizes', 'Place of the actions', 'Confirmation step'],
            },
            {
              title: 'Views',
              text: 'What you can check and take with you',
              nodes: ['UI Preview', 'Prompt', 'Token JSON', 'WCAG Audit'],
            },
          ],
        },
        {
          type: 'code',
          language: 'JSON',
          code: `{
  "component": "briefing",
  "platformTarget": "ios",
  "density": "spacious",
  "tokens": {
    "surface": "var(--surface-floating)",
    "border": "var(--border-strong)",
    "accent": "var(--project-accent)",
    "radius": "24px",
    "smallestTarget": "44px",
    "numericFont": "var(--font-mono)"
  }
}`,
          caption: 'Part of the token JSON for the first preset. The studio shows all of it.',
        },
        {
          type: 'prose',
          paragraphs: [
            'In the audit, nothing passes by default. It reads the target sizes from the specification, measures the contrast of its colors in the theme you have on, and looks for a confirmation in front of any action that cannot be undone. Turn a guardrail off and the check that depends on it fails.',
          ],
        },
      ],
    },
    {
      key: 'platforms',
      title: 'What the Target OS Decides',
      icon: 'devices',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The platform is the one field that changes the shape of a screen. The content stays the same, and so do the tokens for the border (`var(--border-strong)`), the accent and the numerals (`var(--font-mono)`).',
          ],
        },
        {
          type: 'matrix',
          caption: 'The same brief on three platforms',
          columns: ['Rule', 'iOS 26 Glass', 'Android 16 M3', 'Desktop Web'],
          rows: [
            {
              header: 'Panel corners',
              cells: ['24px (Liquid Glass)', '28px (M3 Expressive)', '16px (Desktop Panel)'],
            },
            { header: 'Controls', cells: ['Capsule', '16px corners', '8px corners'] },
            { header: 'Surface token', cells: ['`--surface-floating`', '`--surface-1`', '`--surface-1`'] },
            {
              header: 'Actions',
              cells: ['Floating bar at the bottom', 'Docked bar at the bottom', 'At the end of the header'],
            },
            { header: 'Title', cells: ['Centered', 'At the start', 'At the start'] },
            { header: 'Guarded target size', cells: ['44px', '48px', '44px'] },
          ],
        },
      ],
    },
    {
      key: 'presets',
      title: 'Three Preset Briefs',
      icon: 'checklist',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Each preset is a screen where ==people act on what they read==: a revenue figure, an allergy, a message an agent is about to send. Each comes with the requirements that kind of screen has to meet.',
          ],
        },
        {
          type: 'features',
          columns: 1,
          items: [
            {
              icon: 'trending_up',
              title: 'Fintech Cited Earnings Card',
              text: 'High-trust Q4 earnings briefing card with inline SEC 10-K citation and bull/bear toggle',
              points: [
                'Tabular numerals (`font-variant-numeric: tabular-nums`) prevent layout jitter',
                'Delta indicator pairs color with explicit `+` sign & text label (WCAG 1.4.1)',
                'Citation pill meets 44×44px touch target minimum on mobile',
              ],
            },
            {
              icon: 'health_and_safety',
              title: 'Clinical Exception Triage Card',
              text: 'Pre-operative allergy & consent exception alert requiring 1-tap nurse sign-off',
              points: [
                'FocusTrap locks keyboard tab ring inside high-priority clinical alert',
                'Contrast ≥ 7.2:1 AAA on primary warning banner across Light & Dark themes',
                'Screen-reader `role="alertdialog"` announces severity immediately',
              ],
            },
            {
              icon: 'smart_toy',
              title: 'Agentic Staged Action Drawer',
              text: 'Human-in-the-loop approval card before AI agent dispatches sprint blocker nudges',
              points: [
                'Destructive/mutation CTA separated from secondary Pause/Edit controls',
                'Full keyboard `Escape` pauses staged execution safely',
                'Logical CSS properties (`ps-`, `pe-`, `ms-`) mirror cleanly in RTL',
              ],
            },
          ],
        },
        {
          type: 'note',
          label: 'Requirements, not results',
          text: 'These lines describe what a finished component has to do. The audit in the studio covers the ones it can compute: target size, contrast, use of color and confirmation.',
        },
        {
          type: 'matrix',
          caption: 'Sample content in the previews',
          columns: ['Part', 'Earnings card', 'Triage card', 'Staged action'],
          rows: [
            {
              header: 'Title',
              cells: [
                'NVDA · Q4 Revenue Synthesis',
                'Pre-Op Safety Gate · Ward 4B',
                'Staged Agent Run · #design-system-v3',
              ],
            },
            { header: 'Value', cells: ['$39.3B', 'Penicillin Flag', '3 Reviewers'] },
            {
              header: 'Status',
              cells: [
                '+78% YoY · Data Center Surge',
                'Alternative Cefazolin Confirmed',
                'Diff preview ready · Zero external writes yet',
              ],
            },
            {
              header: 'Source',
              cells: [
                'SEC Form 10-K (Item 7, p. 42) · 98% Confidence',
                'EHR HL7 Sync · Verified 2 min ago by Dr. Lindholm',
                'Policy Guardrail: Stage Mode (Confidence 89%)',
              ],
            },
          ],
          note: 'Written for the presets. None of it is live data, and none of it has been verified.',
        },
      ],
    },
  ],
};

export default study;
