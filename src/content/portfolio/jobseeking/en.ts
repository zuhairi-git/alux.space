import type { CaseStudy } from '../../schema';

const study: CaseStudy = {
  title: '==Job Seeking== Application',
  subtitle: 'Job seeking app for efficient job searching',
  roles: ['Product Designer', 'Frontend Developer', 'AI Integration', 'Prototyping'],
  facts: [
    { icon: 'category', label: 'Project Type', value: 'Mobile Platform, AI-Powered Career Coach' },
    { icon: 'schedule', label: 'Timeline', value: '8 Weeks' },
    { icon: 'build', label: 'Tools', value: 'Next.js, Figma, FigJam' },
    { icon: 'groups', label: 'Roles', value: 'Product Designer, Frontend Developer, AI Integration, Prototyping' },
  ],
  actions: {
    prototype: 'Play prototype',
    designSystem: 'Design System',
  },
  chapters: [
    {
      key: 'objectives',
      title: 'Objectives',
      icon: 'target',
      blocks: [
        {
          type: 'prose',
          lead: true,
          paragraphs: [
            'A cross-platform mobile app designed to streamline job searches for local, part-time, and weekend work. Built with an intelligent AI Copilot and custom iOS/Android themes to make ==finding trusted gig opportunities faster and smarter.==',
            'The running prototype is called **Stride**, and its AI Copilot goes by the name Coach.',
          ],
        },
        {
          type: 'list',
          items: [
            'Deliver an AI Copilot for interactive interview prep and resume tailoring',
            'Implement seamless job discovery localized for weekend and part-time gigs',
            'Enable engaging interactions through dynamic Dashboards and Notifications',
            'Ensure high-fidelity, native-feeling experiences on both iOS and Android',
            'Maintain accessible design paradigms with intelligent quick-actions',
          ],
        },
      ],
    },
    {
      key: 'process',
      title: 'Design Process',
      icon: 'route',
      blocks: [
        { type: 'prose', paragraphs: ['The design process follows the **Double Diamond** model and its four phases.'] },
        {
          type: 'steps',
          items: [
            { title: 'Discover', text: 'Research and interviews to understand user pain points' },
            { title: 'Define', text: 'Analyze insights to frame clear design problems' },
            { title: 'Develop', text: 'Ideate solutions and test prototypes' },
            { title: 'Deliver', text: 'Finalize solution through iterative testing and feedback' },
          ],
        },
      ],
    },
    {
      key: 'discover',
      title: 'Discover Phase',
      icon: 'travel_explore',
      blocks: [
        {
          type: 'quote',
          text: 'How can users quickly find trustworthy local jobs, either temporary or permanent?',
          cite: 'Challenge',
        },
        {
          type: 'prose',
          paragraphs: [
            '**Discovery Insights.** Rising living costs are pushing people to seek extra income—weekend jobs being the most flexible option. A reliable job app helps users showcase their availability and skills efficiently.',
            '**Initial Research.** Job platforms vary in usability and trust. One solution is to introduce job contracts post-match for more reliability and user trust.',
          ],
        },
        {
          type: 'note',
          label: 'Hypothesis',
          text: 'A locally-focused, easy-to-use job app with personalized profiles can better serve job seekers compared to global platforms.',
        },
        { type: 'heading', text: 'Primary Research' },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'target',
              title: 'Objectives',
              points: ['Gauge app awareness and usage', 'Identify user pain points', 'Gather UX improvement suggestions'],
            },
            {
              icon: 'science',
              title: 'Methods',
              points: [
                'Interviews (semi-structured)',
                'Surveys (mixed questions)',
                'App usage tracking',
                'Thematic and quantitative data analysis',
              ],
            },
            {
              icon: 'shield',
              title: 'Ethics',
              points: ['Informed consent', 'Anonymity', 'Voluntary participation'],
            },
          ],
        },
      ],
    },
    {
      key: 'define',
      title: 'Define Phase',
      icon: 'groups',
      blocks: [
        {
          type: 'prose',
          paragraphs: [
            'Three personas frame the design problem: someone who works now and then, someone who works weekends, and someone who makes a living from gigs.',
          ],
        },
        { type: 'heading', text: 'User Personas' },
        {
          type: 'personas',
          labels: { traits: 'Traits', needs: 'Needs', painPoints: 'Pain Points' },
          items: [
            {
              name: 'Allen, 20',
              role: 'Student · Casual User',
              photo: '/images/portfolio/profile-img/allen-student.jpg',
              traits: ['Infrequent', 'Flexible'],
              needs: ['Quick cash', 'Reliable shifts'],
              painPoints: ['Commitment pressure', 'Unclear scheduling'],
            },
            {
              name: 'James, 23',
              role: 'Uni Student · Weekend Worker',
              photo: '/images/portfolio/profile-img/james-uni.jpg',
              traits: ['Consistent', 'Regular'],
              needs: ['2-3 shifts/week', 'Familiar venues'],
              painPoints: ['Competing shifts', 'Study balance'],
            },
            {
              name: 'Eeva, 40',
              role: 'Regular · Pro Gig Worker',
              photo: '/images/portfolio/profile-img/eva-pro.jpg',
              traits: ['Dependable', 'Planner'],
              needs: ['Steady income', 'Flexible roles'],
              painPoints: ['Delayed payout', 'Poor booking UX'],
            },
          ],
        },
        { type: 'heading', text: 'MVP' },
        {
          type: 'prose',
          paragraphs: [
            'MVP supports quick ideation and development for early product maturity—ideal for independent designers and startups.',
          ],
        },
      ],
    },
    {
      key: 'ai-capabilities',
      title: 'AI Capabilities',
      icon: 'auto_awesome',
      blocks: [
        { type: 'prose', paragraphs: ['The AI side of the app helps in three places: the resume, the choice of job and the interview.'] },
        {
          type: 'features',
          columns: 3,
          items: [
            {
              icon: 'edit_document',
              title: 'AI Resume Tailoring',
              text: 'Instantly optimize your resume for specific job descriptions.',
            },
            {
              icon: 'work',
              title: 'Smart Matchmaking',
              text: 'Job suggestions ranked by a match score, based on your unique skills and availability.',
            },
            {
              icon: 'psychology',
              title: 'Interview Prep',
              text: 'Converse with an AI coach to prepare for upcoming interviews.',
            },
          ],
        },
        { type: 'heading', text: 'How the match score works' },
        {
          type: 'prose',
          paragraphs: [
            'Every job in Stride carries a match score, worked out from the CV and the availability the user keeps. Add a skill or free up an evening, and the score of every job it touches changes.',
            'Open a job and the score explains itself: each of the four factors has its own figure and a sentence that says why.',
          ],
        },
        {
          type: 'shares',
          label: 'What the match score is made of',
          source: 'illustrative',
          items: [
            { label: 'Skills', value: 40, text: 'How many of the skills the employer asks for are on the CV.' },
            { label: 'Shift fit', value: 30, text: 'How many of the shifts fall inside the hours the user can work.' },
            { label: 'Distance', value: 15, text: 'How near the job is. Set for each sample job in the prototype.' },
            { label: 'Pay', value: 15, text: 'How the pay compares with the user’s target. Set for each sample job in the prototype.' },
          ],
        },
        {
          type: 'note',
          label: 'Computed and prepared',
          text: 'The match score is computed in the prototype by this fixed rule. Coach’s replies, the polished bio and the tailored cover note are prepared texts: no language model is called.',
        },
      ],
    },
    {
      key: 'prototypes',
      title: 'Live Prototypes',
      icon: 'smartphone',
      blocks: [
        {
          type: 'stage',
          intro:
            'Explore the interactive prototypes built for this platform — each designed to follow native design guidelines for their target platform.',
          labels: {
            'jobseeking-ios': 'iOS Prototype',
            'jobseeking-android': 'Android Prototype',
          },
          badges: {
            'jobseeking-ios': 'iOS 26 Liquid Glass',
            'jobseeking-android': 'Android 16 M3 Expressive',
          },
          notes: {
            'jobseeking-ios': [
              'Explainable match breakdown across skills, shift fit, distance & pay',
              'Quick apply sheet with an editable cover note, drafted from the CV and tailored by Coach',
              'Conversational Career Coach for CV critique & interview prep',
            ],
            'jobseeking-android': [
              'Material 3 Expressive filter chips & tonal match cards',
              'Profile strength score that follows the CV & weekly availability matrix',
              'The same jobs, scores and applications as on iOS, so the two can be compared',
            ],
          },
        },
      ],
    },
    {
      key: 'delivery',
      title: 'Develop Phase & Deliver Phase',
      icon: 'rocket_launch',
      blocks: [
        { type: 'note', label: 'Epic Goal', text: 'Enable ==fast income opportunities== via local gigs' },
        {
          type: 'note',
          label: 'User Testing',
          text: 'User testing was in progress when this study was written, so it reports no test results.',
        },
        { type: 'heading', text: 'Deliver Phase' },
        {
          type: 'list',
          items: [
            '**High-Fidelity Prototype:** Visual walkthrough of the final UI, tested against user goals.',
            '**Design Reviews:** Structured feedback sessions to evaluate UI quality and usability. All feedback is documented.',
            '**Quality Assurance:** Covers usability, cross-device compatibility, and visual consistency',
            '**Design Documentation:** Finalized assets, design decisions, and handoff materials—ready for development collaboration.',
          ],
        },
      ],
    },
  ],
};

export default study;
