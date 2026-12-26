import { prompts } from '../../prompts';
import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: 'Prompt as ==UX==',
  subtitle:
    'Why structuring human intent for probabilistic AI requires the exact rigor of interaction architecture.',
  roles: ['Intent UX', 'Prompt Architecture', 'Design Methodology'],
  facts: [
    { icon: 'edit_document', label: 'Discipline', value: 'Conversational & Intent UX' },
    { icon: 'psychology', label: 'Role', value: 'UX Researcher & Strategist' },
    { icon: 'architecture', label: 'Artifact', value: '5-Pillar Intent Framework' },
    { icon: 'auto_awesome', label: 'Live Companion', value: `${prompts.length} Annotated Blueprints` },
  ],
  actions: {
    prototype: 'Try the comparator',
  },
  chapters: [
    {
      key: 'mapping',
      title: 'Mapping Classic UX to Intent Architecture',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'Prompt engineering is often dismissed as temporary syntax trickery. This study reframes prompt architecture ==as pure UX design==: information hierarchy, constraint framing, error recovery, and deterministic output schemas.',
            'Each familiar UX discipline has a counterpart in a prompt. The lines in the last column are taken from the blueprints in the Prompt Lab.',
          ],
        },
        {
          type: 'matrix',
          caption: 'The same work in another material',
          columns: ['In UX', 'In a prompt', 'A line from the lab'],
          rows: [
            {
              header: 'User Research',
              cells: [
                'Domain & Persona Context',
                '“Adopt the perspective of a Skeptical Senior Portfolio Manager under intense time pressure.”',
              ],
            },
            {
              header: 'Information Architecture',
              cells: ['Schema & Hierarchy Blocks', '“Define four strict surface tiers”'],
            },
            {
              header: 'UX Microcopy',
              cells: ['Explicit Guardrails & Tone', '“Hard guardrail: Zero unsanctioned external messages.”'],
            },
            {
              header: 'Usability Testing',
              cells: [
                'Adversarial Eval Loops',
                '“Propose 3 falsifiable usability test tasks that would prove or disprove genuine user trust within 10 minutes.”',
              ],
            },
          ],
        },
      ],
    },
    {
      key: 'examples',
      title: 'Two Requests, Each Written Twice',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'A request can be written as a wish or as a specification. Here are both versions of two everyday research and design tasks, with what the loose one gets wrong.',
          ],
        },
        { type: 'heading', text: 'UI Design Critique' },
        {
          type: 'compare',
          before: {
            label: 'Unstructured prompt',
            title: 'Critique this checkout screen and tell me how to improve the UX.',
            text: '**Failure Mode:** Produces generic surface advice ("make the CTA bigger, add trust badges") with zero awareness of conversion metrics, WCAG rules, or platform conventions.',
          },
          after: {
            label: 'UX-architected specification',
            title: 'The same request with a role, a context, constraints and an output schema',
            text: '**Outcome:** Yields prioritized engineering tickets with exact contrast, focus-order, and microcopy diffs.',
          },
        },
        {
          type: 'code',
          language: 'UX-architected specification',
          code: `Role: Principal Accessibility & Checkout Conversion Architect
Context: B2B SaaS annual plan upgrade flow (Desktop + Mobile Safari)
Constraints: Must preserve legal VAT disclosure & pass WCAG 2.2 AA (4.5:1 text, 3:1 UI)
Output Schema:
  1. Cognitive Load Bottlenecks (ranked by drop-off severity)
  2. Keyboard & Focus-Order Risks
  3. Concrete Copy & Layout Diffs (Before -> After)`,
        },
        { type: 'heading', text: 'User Interview Synthesis' },
        {
          type: 'compare',
          before: {
            label: 'Unstructured prompt',
            title: 'Summarize these 8 user interview transcripts into key takeaways.',
            text: '**Failure Mode:** Smooths over outlier edge cases, invents composite sentiment, and severs findings from verifiable participant quotes.',
          },
          after: {
            label: 'UX-architected specification',
            title: 'The same request with a role, a guardrail, a task and an output schema',
            text: '**Outcome:** Preserves disconfirming evidence and maintains traceability back to raw participant testimony.',
          },
        },
        {
          type: 'code',
          language: 'UX-architected specification',
          code: `Role: Lead Qualitative UX Researcher
Guardrail: NEVER generalize a claim without attaching [Participant ID + Timestamp]
Task: Cluster 8 transcripts into Jobs-to-be-Done tensions
Output Schema:
  - Tension Statement
  - Supporting Verbatim Quotes (min 2)
  - Contradicting / Disconfirming Evidence
  - Falsifiable Product Hypothesis`,
        },
      ],
    },
    {
      key: 'parts',
      title: 'The Five Parts of a Prompt',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'This study takes a prompt apart into five pieces. Each one answers a question that the model would otherwise answer with a guess. The examples come from the prompts above and from the lab.',
          ],
        },
        {
          type: 'layers',
          items: [
            {
              title: 'Role',
              text: 'Whose judgement should the answer use?',
              nodes: ['Lead Qualitative UX Researcher', 'Principal Product Owner'],
            },
            {
              title: 'Context',
              text: 'Where does the work happen, and for whom?',
              nodes: ['B2B SaaS annual plan upgrade flow', 'Healthcare SaaS'],
            },
            {
              title: 'Constraints',
              text: 'What has to hold, whatever the answer is?',
              nodes: ['Preserve legal VAT disclosure', 'WCAG 2.2 AA', 'Zero unsanctioned external messages'],
            },
            {
              title: 'Output format',
              text: 'What comes back, and in which order?',
              nodes: ['Bottlenecks ranked by drop-off severity', 'Ranked decision matrix'],
            },
            {
              title: 'Error recovery',
              text: 'What happens when the evidence is missing or disagrees?',
              nodes: ['Contradicting / Disconfirming Evidence', 'Low confidence', 'Citation mismatch'],
            },
          ],
        },
      ],
    },
    {
      key: 'comparator',
      title: 'Interactive Naive vs. UX-Structured Comparator',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'This request is a real blueprint from the Prompt Lab, the Regulated SaaS Backlog Trade-Off Synthesizer. Beside it is the same request the way it might be typed in a hurry.',
          ],
        },
        {
          type: 'demo',
          id: 'prompt-conversation',
          title: 'What is the model left to guess?',
          intro:
            'Switch the parts of the prompt on and off. The prompt is rewritten as you go, and every part you take out says what the model now has to decide by itself.',
        },
      ],
    },
    {
      key: 'lab',
      title: 'Explore the Live AI Prompt Lab',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Customize variables live and copy production-tested blueprints in the redesigned AI Lab.',
            'Every blueprint has two blanks to fill in and names what should come back, so ==the request can be reused and the answer can be checked.==',
          ],
        },
        {
          type: 'matrix',
          caption: 'The blueprints in the lab',
          columns: ['Blueprint', 'Area', 'The blanks, as filled in the lab', 'What should come back'],
          rows: [
            {
              header: 'Regulated SaaS Backlog Trade-Off Synthesizer',
              cells: [
                'Product Strategy',
                'Healthcare SaaS · EU MDR & GDPR audit in 8 weeks',
                'Ranked Decision Matrix + Executive Alignment Memo',
              ],
            },
            {
              header: 'Multi-Theme Semantic Token & WCAG 2.2 Auditor',
              cells: [
                'Design Systems',
                'Indigo & Emerald · WCAG 2.2 AA (4.5:1 text, 3:1 UI)',
                'tokens.css Specification + Contrast Verification Table',
              ],
            },
            {
              header: 'Human-in-the-Loop Autonomy & Reversibility Spec',
              cells: [
                'Agentic UX',
                'Automated Sprint Triage & Stakeholder Nudges · Zero unsanctioned external messages',
                'Agent UX State Machine + Trust & Audit UI Spec',
              ],
            },
            {
              header: 'iOS 26 Liquid Glass vs. Android 16 M3 Expressive Translator',
              cells: [
                'UI Architecture',
                'Real-Time Earnings Call AI Briefing & Price Alert Sheet · High-density institutional mobile',
                'Side-by-Side Platform Component & Motion Spec',
              ],
            },
            {
              header: 'Adversarial Product Thesis & Blind-Spot Interrogator',
              cells: [
                'UX Research',
                'Adding an AI Copilot sidebar will cut analyst research time by 40% · Skeptical Senior Portfolio Manager',
                'Pre-Mortem Risk Brief + Falsifiable Usability Protocol',
              ],
            },
          ],
          note: 'The 40% in the last row is a hypothesis for the prompt to attack, not a result.',
        },
        {
          type: 'links',
          items: [
            {
              icon: 'science',
              title: 'Open Interactive AI Prompt Lab',
              text: 'All the blueprints, with their blanks open for editing.',
              href: '/en/prompt/',
            },
            {
              icon: 'smart_toy',
              title: 'Delegate',
              text: 'The autonomy blueprint as a case study: the same three modes, in a simulator you can play.',
              href: '/en/portfolio/delegate/',
            },
          ],
        },
      ],
    },
  ],
};

export default study;
