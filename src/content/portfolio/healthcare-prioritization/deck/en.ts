import type { DeckContent } from './types';

const deck: DeckContent = {
  heading: 'Healthcare prioritization: the executive deck',
  seo: {
    title: 'Healthcare Prioritization: Executive Deck',
    description:
      'Thirteen slides on deciding what to build first on a healthcare SaaS platform, and on settling a release dispute between QA and the CTO. Read them here or export them.',
  },
  name: 'Prioritization and conflict resolution',
  slides: [
    {
      key: 'title',
      kind: 'title',
      label: 'Product ownership case study',
      title: '==Prioritization== and conflict resolution',
      lead: 'Deciding what to build first on a healthcare SaaS platform, and settling a release dispute between QA and the CTO.',
      author: 'Presented by Ali Al-Zuhairi',
    },
    {
      key: 'agenda',
      kind: 'agenda',
      title: 'Agenda',
      items: [
        {
          title: 'Backlog prioritization',
          text: 'What to build first on a healthcare SaaS platform',
          slide: 'criteria',
        },
        {
          title: 'QA and the CTO disagree',
          text: 'Reaching agreement on release readiness',
          slide: 'conflict',
        },
        {
          title: 'Avoiding the next conflict',
          text: 'Raising problems before the release decision',
          slide: 'prevention',
        },
        {
          title: 'Reflection',
          text: 'What this approach shows',
          slide: 'principles',
        },
      ],
    },
    {
      key: 'criteria',
      kind: 'criteria',
      part: 0,
      title: 'Patient safety comes before feature speed and business pressure.',
      lead: 'The platform supports nurses and doctors with digital care pathways. Every request was weighed against four priorities.',
      items: [
        { label: 'Patient safety', level: 'Critical', weight: 3 },
        { label: 'Data reliability', level: 'High', weight: 2 },
        { label: 'Usability', level: 'High', weight: 2 },
        { label: 'Scalability', level: 'Medium', weight: 1 },
      ],
    },
    {
      key: 'ranking',
      kind: 'ranking',
      part: 0,
      title: 'Fix the failed sync first. Growth features can wait.',
      affectsLabel: 'Affects',
      items: [
        {
          title: 'Internal bug: API sync fails for 2% of appointments',
          affects: 'Patient care and appointment reliability',
          why: 'Lost data and failed syncs cause missed appointments. The risk to safety and service agreements is high. Fix it now, root cause included, before any new feature, with monitoring and a rollback ready.',
          level: 'Highest',
          tags: ['Bug', 'Sprint 1', 'Critical'],
        },
        {
          title: 'Nurse feedback: alerts are too subtle',
          affects: 'User experience and workflow efficiency',
          why: 'It affects clinical awareness. Quick wins, such as a visual or priority change, improve safety and satisfaction. Plan a small iteration this sprint.',
          level: 'High',
          tags: ['Story', 'Sprint 1'],
        },
        {
          title: 'New hospital requests: HL7/FHIR export',
          affects: 'Interoperability and future growth',
          why: 'Strategic for sales and integrations, but larger: authentication, mapping and QA. Include it only with dedicated capacity. Otherwise split it into discovery tasks.',
          level: 'Medium',
          tags: ['Task', 'Sprint 2'],
        },
        {
          title: 'Marketing request: push notification analytics',
          affects: 'Business intelligence',
          why: 'Useful for growth and measurement, but not critical to safety. Defer it, or take it as a low-priority item if there is capacity.',
          level: 'Low',
          tags: ['Story', 'Sprint 2'],
        },
      ],
      note: 'The 2% figure is illustrative.',
    },
    {
      key: 'rejected',
      kind: 'rejected',
      part: 0,
      title: 'One request was turned down.',
      request: 'Automated urgent messages to patients, based on their form answers',
      status: 'Rejected',
      tags: ['Customer request', 'Story'],
      verdict:
        'It is safety-critical, with legal and regulatory implications. The risk is high, and there are not enough guardrails for automated urgent medical messages.',
    },
    {
      key: 'reasons',
      kind: 'reasons',
      part: 0,
      title: 'Seven reasons to say no',
      items: [
        {
          title: 'Patient safety',
          text: 'Without clinical review, a message triggered by form answers could give wrong or premature medical advice and harm a patient.',
        },
        {
          title: 'Medical liability',
          text: 'The platform could be held liable for a message that proves wrong or leads to a bad outcome.',
        },
        {
          title: 'Regulation',
          text: 'Urgent health messages typically require HIPAA compliance, FDA approval if they count as medical device decision support, and adherence to medical practice standards.',
        },
        {
          title: 'Clinical validation',
          text: 'Form answers may lack the context an urgent decision needs. Qualified professionals have to interpret them.',
        },
        {
          title: 'False alarms and misses',
          text: 'A trigger could miss a critical nuance or cause needless panic. Trust in the platform would suffer.',
        },
        {
          title: 'Scope creep',
          text: 'A care pathway tool would start making clinical decisions on its own: a different role, with a different risk profile.',
        },
        {
          title: 'Too few guardrails',
          text: 'Without medical oversight, approval workflows and fail-safes, the risk outweighs the benefit.',
        },
      ],
      condition: {
        title: 'Before it can be considered',
        text: 'Regulatory review, legal assessment, clinical validation, and the infrastructure for medical oversight.',
      },
    },
    {
      key: 'conflict',
      kind: 'sides',
      part: 1,
      title: 'Release now, or wait?',
      sides: [
        {
          name: 'QA team',
          position: 'Delay the release. The verification documentation is incomplete.',
          pressures: ['Compliance risk', 'Documentation gaps'],
        },
        {
          name: 'CTO',
          position: 'Release on schedule, to keep our momentum and our commitments.',
          pressures: ['Timeline pressure', 'Stakeholder expectations'],
        },
      ],
      question: 'How should this conflict be resolved?',
    },
    {
      key: 'common-ground',
      kind: 'statement',
      part: 1,
      title: 'Compliance and product safety are not negotiable.',
      text: 'That was the common ground. Both sides also recognized that predictable delivery and development momentum matter.',
    },
    {
      key: 'steps',
      kind: 'steps',
      part: 1,
      title: 'A structured conversation, in four steps',
      items: [
        {
          title: 'Acknowledge both concerns',
          text: 'QA is committed to quality. The CTO is under schedule pressure. Both want to deliver value safely.',
        },
        {
          title: 'Sort the bugs by severity',
          points: [
            { term: 'Critical', text: 'patient safety or data integrity' },
            { term: 'High', text: 'a major function is broken' },
            { term: 'Medium', text: 'significant, but not blocking' },
            { term: 'Low', text: 'cosmetic, or an edge case' },
          ],
        },
        {
          title: 'Agree on release criteria',
          points: [
            { term: 'Must fix', text: 'every critical bug' },
            { term: 'Should fix', text: 'high-priority bugs in core workflows' },
            { term: 'Can defer', text: 'medium and low bugs, documented for the next sprint' },
          ],
        },
        {
          title: 'Plan for the remaining risk',
          points: [
            { term: 'Monitoring', text: 'for known issues' },
            { term: 'Rollback', text: 'if problems arise' },
            { term: 'Communication', text: 'with stakeholders' },
          ],
        },
      ],
    },
    {
      key: 'actions',
      kind: 'actions',
      part: 1,
      title: 'Agreed: work continues while QA confirms what the release needs.',
      lanes: [
        {
          owner: 'QA',
          text: 'Identifies the minimum critical documentation the release needs for compliance.',
        },
        {
          owner: 'Development',
          text: 'Continues in parallel, so that areas without risk are not blocked.',
        },
      ],
      gate: {
        title: 'Final readiness checkpoint',
        text: 'Before the release, QA signs off the key verification items.',
      },
      outcome:
        'Delivery stays disciplined, and quality and regulatory standards are respected. This is collaboration, not compromise.',
    },
    {
      key: 'prevention',
      kind: 'meetings',
      part: 2,
      title: 'Meet twice before the release decision.',
      items: [
        {
          title: 'Mini-team meeting',
          who: 'QA, development and product',
          text: 'Find problems early.',
          points: ['Identify risks and blockers', 'Surface documentation gaps', 'Align on technical readiness'],
        },
        {
          title: 'Leadership alignment',
          who: 'The team and leadership',
          text: 'Everyone sees the same information before the decision.',
          points: ['Shared context for all stakeholders', 'Informed decisions', 'Clear accountability'],
        },
      ],
      decision: 'Formal release decision',
      outcome:
        'A small amount of time up front prevents longer delays and tension later, and takes last-minute pressure and emotion out of the debate.',
    },
    {
      key: 'principles',
      kind: 'principles',
      part: 3,
      title: 'Prioritize by ==impact, risk and value.==',
      lead: 'Keep the team aligned through structured reasoning and transparent communication.',
      items: [
        {
          title: 'Impact first',
          text: 'Patient safety and data reliability come before everything else.',
        },
        {
          title: 'Aware of risk',
          text: 'Balance speed with compliance. Frameworks such as RICE, MoSCoW and WSJF keep emotion out of prioritization.',
        },
        {
          title: 'Collaborative',
          text: 'Build alignment rather than rely on authority. Clear, honest dialogue builds trust and aligns expectations.',
        },
      ],
    },
    {
      key: 'closing',
      kind: 'closing',
      part: 3,
      title: 'Thank you',
      text: 'A product owner balances stakeholder needs, technical constraints and business value, and stays focused on users and on the team working together.',
      invitation: 'Questions and discussion',
    },
  ],
};

export default deck;
