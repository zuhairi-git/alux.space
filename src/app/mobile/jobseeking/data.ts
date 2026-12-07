// Sample data for the Stride prototype. Every person, employer and figure is fictional.

export type TabKey = 'dashboard' | 'jobs' | 'copilot' | 'notifications' | 'profile';
export const TAB_KEYS: readonly TabKey[] = ['dashboard', 'jobs', 'copilot', 'notifications', 'profile'];

// ── Availability ─────────────────────────────────────────────────────────────

export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
export type DayPart = 'morning' | 'afternoon' | 'evening';
export type Availability = Record<DayKey, DayPart[]>;

export const DAYS: { key: DayKey; name: string }[] = [
  { key: 'Mon', name: 'Monday' },
  { key: 'Tue', name: 'Tuesday' },
  { key: 'Wed', name: 'Wednesday' },
  { key: 'Thu', name: 'Thursday' },
  { key: 'Fri', name: 'Friday' },
  { key: 'Sat', name: 'Saturday' },
  { key: 'Sun', name: 'Sunday' },
];

export const DAY_PARTS: { key: DayPart; label: string }[] = [
  { key: 'morning', label: 'Morning' },
  { key: 'afternoon', label: 'Afternoon' },
  { key: 'evening', label: 'Evening' },
];

// ── Profile ──────────────────────────────────────────────────────────────────

export interface Profile {
  bio: string;
  /** The bio has been through the Coach, which is worth 23 points of strength. */
  bioPolished: boolean;
  skills: string[];
  availability: Availability;
}

export const ALL_SKILLS = [
  'Customer service',
  'Bartending',
  'Barista',
  'Sales',
  'Event staff',
  'Driving',
  'Catering',
  'Tutoring',
];

export const initialProfile: Profile = {
  bio: 'Motivated and adaptable hospitality professional with 3+ years of weekend and part-time experience.',
  bioPolished: false,
  skills: ['Customer service', 'Barista', 'Event staff'],
  availability: {
    Mon: [],
    Tue: [],
    Wed: ['evening'],
    Thu: [],
    Fri: ['evening'],
    Sat: ['morning', 'afternoon', 'evening'],
    Sun: ['morning', 'afternoon', 'evening'],
  },
};

/** What the Coach offers in place of the bio above. */
export const polishedBio =
  'Dynamic hospitality professional with 3+ years of proven experience in high-volume customer environments. Known for exceptional service, quick adaptability and a collaborative team spirit, and available for local part-time and weekend roles.';

export const experience = [
  { role: 'Weekend barista', place: 'Kahvila Aalto', duration: '8 months' },
  { role: 'Event crew', place: 'Summer Sound Festival', duration: '2 events' },
];

/** The hourly pay the user is aiming for; the pay factor is read against it. */
export const PAY_TARGET = '€13/h';

// ── Jobs ─────────────────────────────────────────────────────────────────────

export type JobType = 'Weekend' | 'Evening' | 'Remote' | 'Retail';

export interface Job {
  id: string;
  title: string;
  company: string;
  icon: string;
  location: string;
  wage: string;
  type: JobType;
  isNew?: boolean;
  /** Skills the employer asks for; the skills factor is the share on the CV. */
  skills: string[];
  /** Shifts on offer; the shift factor is the share inside the user's availability. */
  shifts: [DayKey, DayPart][];
  /** The shifts in words. */
  schedule: string;
  /** Fixed factors: how near it is and how the pay compares with the target. */
  distance: { score: number; note: string };
  pay: { score: number; note: string };
  summary: string;
  posted: string;
}

export const jobs: Job[] = [
  {
    id: 'daybreak',
    title: 'Café Barista',
    company: 'Daybreak Coffee',
    icon: 'local_cafe',
    location: '0.8 km away',
    wage: '€13/h',
    type: 'Weekend',
    skills: ['Barista', 'Customer service'],
    shifts: [
      ['Sat', 'morning'],
      ['Sun', 'morning'],
    ],
    schedule: 'Sat and Sun mornings',
    distance: { score: 95, note: '0.8 km from home, about 4 minutes by bike.' },
    pay: { score: 70, note: '€13/h, right on your €13 target.' },
    summary:
      'A neighbourhood café looking for a weekend barista who enjoys regulars as much as the rush. Opening shifts, tips shared, training on their roast.',
    posted: 'Posted today',
  },
  {
    id: 'copper-tap',
    title: 'Weekend Bartender',
    company: 'The Copper Tap',
    icon: 'martini-glass',
    location: '1.2 km away',
    wage: '€14–16/h',
    type: 'Weekend',
    skills: ['Bartending', 'Customer service'],
    shifts: [
      ['Fri', 'evening'],
      ['Sat', 'evening'],
    ],
    schedule: 'Fri and Sat evenings',
    distance: { score: 90, note: '1.2 km from home, about 6 minutes by bike.' },
    pay: { score: 90, note: '€14–16/h, €1 to €3 above your target.' },
    summary:
      'A busy local pub that needs a second pair of hands behind the bar on its two fullest nights. Late finish, staff meal included.',
    posted: 'Posted 2 days ago',
  },
  {
    id: 'volt',
    title: 'Retail Assistant',
    company: 'Volt Street Tech',
    icon: 'shopping_bag',
    location: 'City centre',
    wage: '€12.50/h',
    type: 'Retail',
    isNew: true,
    skills: ['Sales', 'Customer service'],
    shifts: [
      ['Sat', 'afternoon'],
      ['Sun', 'afternoon'],
    ],
    schedule: 'Sat and Sun afternoons',
    distance: { score: 80, note: 'City centre, about 12 minutes by tram.' },
    pay: { score: 60, note: '€12.50/h, 50 cents under your target.' },
    summary:
      'An independent electronics shop wants a friendly weekend assistant for the shop floor and the till. Product training is paid.',
    posted: 'Posted 2 hours ago',
  },
  {
    id: 'harbour',
    title: 'Event Security',
    company: 'Harbour Guard',
    icon: 'security',
    location: 'Stadium',
    wage: '€16/h',
    type: 'Evening',
    skills: ['Event staff', 'Customer service'],
    shifts: [
      ['Wed', 'evening'],
      ['Thu', 'evening'],
      ['Fri', 'evening'],
      ['Sat', 'evening'],
    ],
    schedule: 'Wed to Sat evenings',
    distance: { score: 60, note: 'The stadium, about 25 minutes by bus.' },
    pay: { score: 95, note: '€16/h, €3 above your target.' },
    summary:
      'Stewarding and entry checks at concerts and match nights. You choose which evenings you take; a licence course is arranged for you.',
    posted: 'Posted 3 days ago',
  },
  {
    id: 'brightside',
    title: 'Maths Tutor',
    company: 'Brightside Tutoring',
    icon: 'school',
    location: 'Remote',
    wage: '€20/h',
    type: 'Remote',
    skills: ['Tutoring', 'Customer service'],
    shifts: [
      ['Mon', 'evening'],
      ['Wed', 'evening'],
    ],
    schedule: 'Mon and Wed evenings',
    distance: { score: 100, note: 'Remote, so there is no commute.' },
    pay: { score: 100, note: '€20/h, €7 above your target.' },
    summary:
      'Online maths sessions for secondary-school pupils, one to one. Lesson plans are provided; you bring the patience.',
    posted: 'Posted 5 days ago',
  },
  {
    id: 'lumo',
    title: 'Weekend Barista',
    company: 'Café Lumo',
    icon: 'local_cafe',
    location: '1.6 km away',
    wage: '€13/h',
    type: 'Weekend',
    skills: ['Barista', 'Customer service'],
    shifts: [
      ['Sat', 'morning'],
      ['Sat', 'afternoon'],
      ['Sun', 'morning'],
    ],
    schedule: 'Sat daytime and Sun mornings',
    distance: { score: 85, note: '1.6 km from home, about 8 minutes by bike.' },
    pay: { score: 70, note: '€13/h, right on your €13 target.' },
    summary: 'A bright corner café with a brunch crowd. They are hiring one barista for the weekend team.',
    posted: 'Posted last week',
  },
  {
    id: 'cityline',
    title: 'Event Staff',
    company: 'Cityline Events',
    icon: 'celebration',
    location: 'City centre',
    wage: '€16/h',
    type: 'Evening',
    skills: ['Event staff', 'Catering'],
    shifts: [
      ['Fri', 'evening'],
      ['Sat', 'evening'],
    ],
    schedule: 'Fri and Sat evenings',
    distance: { score: 70, note: 'Venues around the centre, about 15 minutes by tram.' },
    pay: { score: 95, note: '€16/h, €3 above your target.' },
    summary: 'Front-of-house and floor crew for receptions and launches. Shifts are offered week by week.',
    posted: 'Posted last week',
  },
  {
    id: 'lantern',
    title: 'Retail Assistant',
    company: 'Paper Lantern Books',
    icon: 'menu_book',
    location: 'Old town',
    wage: '€12.50/h',
    type: 'Retail',
    skills: ['Sales', 'Customer service'],
    shifts: [
      ['Sat', 'morning'],
      ['Sat', 'afternoon'],
    ],
    schedule: 'Saturdays, all day',
    distance: { score: 75, note: 'The old town, about 14 minutes by tram.' },
    pay: { score: 60, note: '€12.50/h, 50 cents under your target.' },
    summary: 'A second-hand bookshop that needs Saturday help with customers, shelving and the till.',
    posted: 'Posted 2 weeks ago',
  },
];

export const jobById = (id: string | undefined) => jobs.find((job) => job.id === id);

// The Jobs screen: which list, and which kind of shift.
export type JobView = 'matches' | 'saved' | 'applied';
export const JOB_VIEWS: readonly JobView[] = ['matches', 'saved', 'applied'];

export type JobFilter = 'all' | 'weekend' | 'evening' | 'remote' | 'retail';
export const JOB_FILTERS: { key: JobFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'weekend', label: 'Weekend' },
  { key: 'evening', label: 'Evening' },
  { key: 'remote', label: 'Remote' },
  { key: 'retail', label: 'Retail' },
];

// ── Applications ─────────────────────────────────────────────────────────────

export type ApplicationStatus = 'Applied' | 'Viewed' | 'Interview';
export const APPLICATION_STEPS: readonly ApplicationStatus[] = ['Applied', 'Viewed', 'Interview'];

export interface Application {
  jobId: string;
  status: ApplicationStatus;
  when: string;
}

export const initialApplications: Application[] = [
  { jobId: 'lumo', status: 'Interview', when: '2h ago' },
  { jobId: 'cityline', status: 'Applied', when: '1d ago' },
  { jobId: 'lantern', status: 'Viewed', when: '3d ago' },
];

/** The application whose employer has asked for an interview. */
export const INTERVIEW_JOB = 'lumo';

export interface InterviewSlot {
  id: string;
  label: string;
  day: DayKey;
  part: DayPart;
}

export const interviewSlots: InterviewSlot[] = [
  { id: 'thu', label: 'Thu 16:30', day: 'Thu', part: 'afternoon' },
  { id: 'sat', label: 'Sat 10:00', day: 'Sat', part: 'morning' },
  { id: 'sun', label: 'Sun 12:30', day: 'Sun', part: 'afternoon' },
];

// ── Alerts ───────────────────────────────────────────────────────────────────

export type NoticeKind = 'interview' | 'match' | 'insight' | 'application';

export interface Notice {
  id: string;
  kind: NoticeKind;
  time: string;
  unread: boolean;
  jobId?: string;
}

export const initialNotices: Notice[] = [
  { id: 'invite', kind: 'interview', time: 'Just now', unread: true, jobId: INTERVIEW_JOB },
  { id: 'match-volt', kind: 'match', time: '2h ago', unread: true, jobId: 'volt' },
  { id: 'weekly', kind: 'insight', time: '1d ago', unread: false },
];

// ── Insights ─────────────────────────────────────────────────────────────────

export type InsightPeriod = 'week' | 'month';

export const insights: Record<
  InsightPeriod,
  {
    caption: string;
    views: { value: string; change: string };
    interviews: { value: string; change: string };
    chartTitle: string;
    bars: { label: string; name: string; value: number }[];
  }
> = {
  week: {
    caption: 'Last 7 days',
    views: { value: '142', change: '+28%' },
    interviews: { value: '1', change: 'New' },
    chartTitle: 'Profile views by day',
    bars: [
      { label: 'M', name: 'Monday', value: 25 },
      { label: 'T', name: 'Tuesday', value: 50 },
      { label: 'W', name: 'Wednesday', value: 40 },
      { label: 'T', name: 'Thursday', value: 66 },
      { label: 'F', name: 'Friday', value: 80 },
      { label: 'S', name: 'Saturday', value: 72 },
      { label: 'S', name: 'Sunday', value: 90 },
    ],
  },
  month: {
    caption: 'Last 30 days',
    views: { value: '486', change: '+41%' },
    interviews: { value: '2', change: '+1' },
    chartTitle: 'Profile views by week',
    bars: [
      { label: 'W1', name: 'Week 1', value: 48 },
      { label: 'W2', name: 'Week 2', value: 62 },
      { label: 'W3', name: 'Week 3', value: 71 },
      { label: 'W4', name: 'Week 4', value: 100 },
    ],
  },
};

export const achievements = [
  { icon: 'bolt', label: 'Fast responder', earned: true },
  { icon: 'military_tech', label: 'Top match', earned: true },
  { icon: 'trending_up', label: 'Rising talent', earned: false },
];

// ── Sheets ───────────────────────────────────────────────────────────────────

export type SheetKey = 'cv' | 'availability' | 'insights' | 'interview';
export const SHEET_KEYS: readonly SheetKey[] = ['cv', 'availability', 'insights', 'interview'];

export const quickActions: { key: SheetKey | 'jobs'; icon: string; label: string; desc: string }[] = [
  { key: 'cv', icon: 'edit_document', label: 'Update CV', desc: 'Bio, skills, experience' },
  { key: 'availability', icon: 'event', label: 'Availability', desc: 'When you can work' },
  { key: 'insights', icon: 'insights', label: 'Insights', desc: 'Views and replies' },
  { key: 'jobs', icon: 'search', label: 'Browse jobs', desc: 'Find local shifts' },
];

// ── Coach ────────────────────────────────────────────────────────────────────

export type CoachTopic = 'jobs' | 'cv' | 'interview' | 'skills';

export interface CoachReply {
  text: string;
  /** Jobs the answer rests on, shown under it and opened with a tap. */
  jobs?: string[];
  /** One thing to do next. */
  action?: { label: string; sheet: SheetKey };
}

export const coachReplies: Record<CoachTopic, CoachReply> = {
  jobs: {
    text: 'Based on your availability, I found a matching shift at The Copper Tap this weekend, and Daybreak Coffee is looking for exactly your barista experience. Both fit the hours you have set. Would you like me to tailor your CV for either role?',
    jobs: ['daybreak', 'copper-tap'],
  },
  cv: {
    text: 'Your bio reads well, but it undersells three years of weekend work. I can rewrite it around the words hospitality employers search for: high-volume service, adaptability, teamwork. That change alone usually lifts profile strength by about 23 points.',
    action: { label: 'Open my CV', sheet: 'cv' },
  },
  interview: {
    text: 'Cafés tend to ask three things.\n1. “Tell me about a rush you handled.” Pick one busy shift and say what you did first.\n2. “How do you deal with a wrong order?” Apologise, remake it, move on.\n3. “When can you start?” Your weekends are open, so say so plainly.\nWant to rehearse the first one with me?',
    jobs: ['lumo'],
    action: { label: 'Pick an interview time', sheet: 'interview' },
  },
  skills: {
    text: 'Two skills would move the most. Bartending takes The Copper Tap from a good match to a strong one, and Sales does the same for both retail roles. If you have done either, even informally, add it to your CV and the scores update straight away.',
    jobs: ['copper-tap', 'volt'],
    action: { label: 'Open my CV', sheet: 'cv' },
  },
};

export const suggestedPrompts = [
  { icon: 'search', label: 'Find jobs', prompt: 'Find weekend jobs near me' },
  { icon: 'description', label: 'Tailor CV', prompt: 'Tailor my CV for hospitality' },
  { icon: 'record_voice_over', label: 'Interview prep', prompt: 'Prep me for a barista interview' },
  { icon: 'bolt', label: 'Update skills', prompt: 'Which skills should I add?' },
];
