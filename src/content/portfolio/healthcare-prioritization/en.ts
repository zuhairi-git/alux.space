import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Healthcare Product Prioritization',
  subtitle: 'Strategic Conflict Resolution in SaaS',
  roles: ['Product Owner'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Product Management Case Study' },
    { icon: 'schedule', label: 'Timeline', value: '2 Week Sprint Cycle' },
    { icon: 'build', label: 'Tools & Methodologies', value: 'Agile, Jira, Risk Matrix, Stakeholder Mapping' },
    { icon: 'rule', label: 'Compliance', value: 'HIPAA, Medical Device Regulations' },
  ],
  actions: {
    prototype: 'Try the simulator',
    designSystem: 'Design System',
  },
  chapters: [
    {
      key: 'context',
      title: 'The Context',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Navigating the complex balance between strict regulatory compliance and agile product delivery. A case study on prioritization, stakeholder management, and process optimization.',
          ],
        },
        {
          type: 'quote',
          text: "In a healthcare SaaS platform supporting nurses and doctors, prioritization isn't just about business value—it's about patient safety.",
        },
        {
          type: 'prose',
          paragraphs: [
            'We faced a critical backlog containing a mix of safety issues, UX improvements, and strategic integrations. It left two questions to settle: what to build first, and when a release was ready to go out.',
          ],
        },
      ],
    },
    {
      key: 'priorities',
      title: 'Strategic Prioritization',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'The backlog came down to five items. The table shows what each one covers, how critical it was and where it ended up.',
          ],
        },
        {
          type: 'matrix',
          caption: 'The five backlog items',
          columns: ['Item', 'Priority', 'Status', 'What it covers'],
          rows: [
            {
              header: 'Patient Safety `HC\u2011134`',
              cells: ['Critical', 'Active', 'Fixing data-sync failures. **Non-negotiable.**'],
            },
            {
              header: 'Nurse UX `HC\u2011142`',
              cells: ['Critical', 'Active', 'Improving alert visibility to ensure clinical awareness.'],
            },
            {
              header: 'Strategic Growth `HC\u2011156`',
              cells: ['Medium', 'Backlog', 'HL7/FHIR export features.'],
            },
            {
              header: 'Marketing Analytics `HC\u2011161`',
              cells: ['Low', 'Backlog', 'Push notification stats.'],
            },
            {
              header: 'Automated Urgent Messages `HC\u2011168`',
              cells: ['—', 'Rejected', 'Urgent messages sent automatically, based on form answers.'],
            },
          ],
        },
        {
          type: 'shares',
          label: 'Appointments impacted by data-sync failures',
          source: 'illustrative',
          items: [
            { label: 'Impacted', value: 2, text: 'A small share, and still the first item to fix.' },
            { label: 'Not impacted', value: 98 },
          ],
        },
      ],
    },
    {
      key: 'decisions',
      title: 'Decision Framework',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'We used a risk-based approach to filter requests. Three of the five items show what that meant in practice.',
          ],
        },
        {
          type: 'decisions',
          labels: { context: 'Request', decision: 'Decision' },
          items: [
            {
              title: 'Automated Urgent Messages',
              status: 'Rejected',
              context: 'Automated urgent messages based on form answers.',
              decision:
                'We rejected the request due to **high clinical risk** and lack of medical oversight/regulatory guardrails.',
            },
            {
              title: 'HL7/FHIR Export',
              status: 'Scoped',
              context: 'Export features for strategic growth.',
              decision: 'Valuable but scoped for dedicated capacity.',
            },
            {
              title: 'Marketing Analytics',
              status: 'Deferred',
              context: 'Push notification stats.',
              decision: 'Valuable for growth, but safe to defer.',
            },
          ],
        },
      ],
    },
    {
      key: 'simulator',
      title: 'Interactive Prioritization Workbench',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Here you can weigh trade-offs of the same kind yourself. The simulator has a sample backlog of its own, separate from the five items above, and it goes by the weights alone. In the case itself, patient safety was never up for negotiation.',
          ],
        },
        {
          type: 'demo',
          id: 'healthcare-simulator',
          title: 'Interactive Healthcare Backlog Trade-Off Simulator',
          intro:
            'Adjust strategic weights across Patient Safety, Clinical UX, Tech Debt, and ARR to see how Q3 sprint commitments shift. Start from a preset, or set your own mix.',
        },
      ],
    },
    {
      key: 'conflict',
      title: 'The Conflict',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'A critical release standoff occurred between QA and the CTO. Each side had a reason of its own.',
          ],
        },
        {
          type: 'matrix',
          caption: 'Two positions on one release',
          columns: ['Side', 'Position', 'Reason'],
          rows: [
            {
              header: 'QA Team',
              cells: ['Demanded a delay', 'Incomplete verification documentation'],
            },
            {
              header: 'CTO',
              cells: ['Pushed for release', 'To maintain schedule commitments'],
            },
          ],
        },
        { type: 'heading', text: 'Conflict Resolution' },
        {
          type: 'steps',
          items: [
            {
              title: 'Alignment Reached',
              text: 'Acknowledged that regulatory compliance and safety are non-negotiable, but delivery momentum is also critical.',
            },
            {
              title: 'Key Outcome',
              text: 'Foster collaboration rather than compromise. Maintain delivery discipline while respecting standards.',
            },
            {
              title: 'Agreed Actions',
              points: [
                'QA identifies minimum critical documentation required for compliance.',
                'Development continues in parallel on non-risk areas.',
                'Final readiness checkpoint established for QA sign-off.',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'prevention',
      title: 'Prevention Strategy',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'To permanently resolve the friction between speed and safety, we re-engineered our delivery process.',
          ],
        },
        {
          type: 'features',
          items: [
            {
              icon: 'checklist',
              title: 'Shift-Left Compliance',
              text: "Integrated QA verification requirements into the user story 'Definition of Ready'. We moved compliance checks to the grooming phase, preventing documentation debt from accumulating.",
            },
            {
              icon: 'gavel',
              title: 'Unified Release Protocol',
              text: "Established a formal 'Go/No-Go' council where Product, Engineering, and QA leads must unanimously review evidence 48h before release.",
            },
          ],
        },
        {
          type: 'note',
          label: 'Shift-Left Concept',
          text: "Moving critical testing and compliance activities earlier in the development lifecycle (to the 'left') rather than waiting for the final validation phase.",
        },
      ],
    },
    {
      key: 'outcomes',
      title: 'Outcomes & Learnings',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Three takeaways hold for both questions, what to build first and when to release.',
          ],
        },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'health_and_safety',
              title: 'Impact-Driven',
              text: 'Patient safety and reliability always come first.',
            },
            {
              icon: 'speed',
              title: 'Risk-Aware',
              text: 'Balancing speed with strict compliance requirements.',
            },
            {
              icon: 'handshake',
              title: 'Collaborative',
              text: 'Fostering alignment over authority.',
            },
          ],
        },
        { type: 'heading', text: 'Product Owner Excellence' },
        {
          type: 'prose',
          paragraphs: [
            'Success means balancing stakeholder needs, technical constraints, and business value while maintaining focus on user outcomes and team collaboration.',
          ],
        },
      ],
    },
  ],
};

export default study;
