import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Intelligence ==by Design==',
  subtitle: 'Workflow acceleration and trust in a live enterprise analytics platform.',
  roles: ['Enterprise AI', 'UX Research'],
  facts: [
    { icon: 'insights', label: 'Environment', value: 'Enterprise Analytics SaaS' },
    { icon: 'groups', label: 'Role', value: 'Product Owner & Lead Designer' },
    { icon: 'schedule', label: 'Time-to-Insight', value: '−40% · Illustrative' },
    { icon: 'trending_up', label: 'SUS Score Lift', value: '67 → 81 (+14 pts) · Illustrative' },
  ],
  actions: {
    prototype: 'Try the comparison',
  },
  chapters: [
    {
      key: 'problem',
      title: 'Strategic Problem & Anti-Gimmick Mandate',
      icon: 'lightbulb',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Many AI features ship as decorative chat buttons that users ==try once and abandon.==',
            'At Webropol, the goal was to embed intelligence directly into the highest-friction moments of survey design, open-text clustering, and executive reporting.',
          ],
        },
      ],
    },
    {
      key: 'manual-workflow',
      title: 'Legacy Manual Workflow',
      icon: 'history',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Before, a report passed through three manual tasks, and each one had its own friction.'],
        },
        {
          type: 'steps',
          items: [
            { title: 'Manual Question Drafting', text: 'High bias risk & repetitive scale setup' },
            { title: 'CSV Export & Tagging 600+ Open Answers', text: 'Manual spreadsheet coding bottleneck' },
            { title: 'Slide Summary Writing', text: 'Copy-pasting charts without narrative synthesis' },
          ],
        },
      ],
    },
    {
      key: 'embedded-workflow',
      title: 'Embedded AI Workflow',
      icon: 'auto_awesome',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The three tasks stay, and the intelligence sits inside each of them. What it proposes can be checked or changed on the spot: phrasing is flagged inline, themes link back to what people wrote, and the brief stays editable.',
          ],
        },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'edit',
              title: 'Intent-Guided Survey Structuring',
              text: 'AI flags leading phrasing & suggests validated scales inline',
            },
            {
              icon: 'format_quote',
              title: 'Source-Linked Theme Clustering',
              text: 'Sentiment & topic clusters linked to verbatim quotes',
            },
            {
              icon: 'edit_document',
              title: 'Editable Executive Brief Draft',
              text: '1-click cited summary with human-editable takeaways',
            },
          ],
        },
      ],
    },
    {
      key: 'before-after',
      title: 'Before vs. After Workflow',
      icon: 'compare',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The comparison counts the active work in the three tasks and nothing else. It is a different figure from the −40% in the outcomes, which refers to the whole time it takes to generate a report.',
          ],
        },
        {
          type: 'demo',
          id: 'intelligence-before-after',
          title: 'One report, task by task',
          intro: 'Choose which workflow to show, then set how many reports you make in a month.',
        },
      ],
    },
    {
      key: 'outcomes',
      title: 'Product Outcomes',
      icon: 'trending_up',
      blocks: [
        {
          type: 'prose',
          paragraphs: ['Three figures sum up what changed: ==the time, the handoffs and how usable people found it.== The time here is the whole time it takes to generate a report, not the active minutes compared above.'],
        },
        {
          type: 'metrics',
          items: [
            {
              value: '−40%',
              label: 'End-to-end reduction in report generation time across 8 usability benchmark participants',
              source: 'illustrative',
            },
            {
              value: '3 → 0',
              label: 'Manual CSV export-and-recode handoffs eliminated from open-text analysis',
              source: 'illustrative',
            },
            {
              value: '67 → 81',
              label: 'System Usability Scale (SUS) improvement driven by inline verbatim citations',
              source: 'illustrative',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
