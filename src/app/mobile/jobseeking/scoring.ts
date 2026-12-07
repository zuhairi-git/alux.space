import { jobs, type CoachTopic, type Job, type Profile } from './data';

// How Stride arrives at its numbers. A match is not a figure handed down with
// the job: it is worked out from the CV and the availability the user keeps,
// so changing either moves every ring in the app.

export type MatchTier = 'Strong' | 'Good' | 'Fair';

export interface MatchFactor {
  key: 'skills' | 'shifts' | 'distance' | 'pay';
  label: string;
  score: number;
  note: string;
}

export interface Match {
  total: number;
  tier: MatchTier;
  factors: MatchFactor[];
}

const WEIGHTS = { skills: 0.4, shifts: 0.3, distance: 0.15, pay: 0.15 };

export const matchTier = (value: number): MatchTier => (value >= 85 ? 'Strong' : value >= 70 ? 'Good' : 'Fair');

const list = (items: string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

export function scoreJob(job: Job, profile: Profile): Match {
  const have = job.skills.filter((skill) => profile.skills.includes(skill));
  const missing = job.skills.filter((skill) => !profile.skills.includes(skill));
  const free = job.shifts.filter(([day, part]) => profile.availability[day].includes(part));

  const skills = Math.round((have.length / job.skills.length) * 100);
  const shifts = Math.round((free.length / job.shifts.length) * 100);
  const total = Math.round(
    skills * WEIGHTS.skills + shifts * WEIGHTS.shifts + job.distance.score * WEIGHTS.distance + job.pay.score * WEIGHTS.pay
  );

  return {
    total,
    tier: matchTier(total),
    factors: [
      {
        key: 'skills',
        label: 'Skills',
        score: skills,
        note:
          missing.length === 0
            ? `${list(have)} ${have.length > 1 ? 'are' : 'is'} on your CV.`
            : `${have.length} of ${job.skills.length} asked for ${have.length === 1 ? 'is' : 'are'} on your CV. Add ${list(missing)} to raise this.`,
      },
      {
        key: 'shifts',
        label: 'Shift fit',
        score: shifts,
        note:
          free.length === job.shifts.length
            ? `You are free for every shift: ${job.schedule}.`
            : free.length === 0
              ? `None of the shifts (${job.schedule}) are in your availability.`
              : `You are free for ${free.length} of ${job.shifts.length} shifts (${job.schedule}).`,
      },
      { key: 'distance', label: 'Distance', score: job.distance.score, note: job.distance.note },
      { key: 'pay', label: 'Pay', score: job.pay.score, note: job.pay.note },
    ],
  };
}

export function scoreAll(profile: Profile): Record<string, Match> {
  return Object.fromEntries(jobs.map((job) => [job.id, scoreJob(job, profile)]));
}

// ── Profile strength ─────────────────────────────────────────────────────────

export interface Strength {
  total: number;
  label: 'Strong' | 'Good' | 'Getting started';
  /** What would raise it, most valuable first. */
  next: { label: string; points: number }[];
}

const SKILL_POINTS = 6;
const SKILL_CAP = 5;
const POLISH_POINTS = 23;

export function profileStrength(profile: Profile): Strength {
  const counted = Math.min(profile.skills.length, SKILL_CAP);
  const hasHours = Object.values(profile.availability).some((parts) => parts.length > 0);
  // 28 for the parts a prototype does not let you edit: contact details and experience.
  const total = Math.min(
    100,
    28 + counted * SKILL_POINTS + (profile.bio.trim().length >= 30 ? 7 : 0) + (profile.bioPolished ? POLISH_POINTS : 0) + (hasHours ? 15 : 0)
  );

  const next: Strength['next'] = [];
  if (!profile.bioPolished) next.push({ label: 'Let Coach polish your bio', points: POLISH_POINTS });
  if (counted < SKILL_CAP) {
    const more = SKILL_CAP - counted;
    next.push({ label: `Add ${more} more ${more === 1 ? 'skill' : 'skills'}`, points: more * SKILL_POINTS });
  }
  if (!hasHours) next.push({ label: 'Set the hours you can work', points: 15 });

  return { total, label: total >= 85 ? 'Strong' : total >= 60 ? 'Good' : 'Getting started', next };
}

// ── Cover notes ──────────────────────────────────────────────────────────────

/** The note Quick apply starts from: the job's own words and the user's CV. */
export function draftNote(job: Job, profile: Profile): string {
  const have = job.skills.filter((skill) => profile.skills.includes(skill));
  const experience = have.length > 0 ? `I have hands-on experience in ${list(have).toLowerCase()}` : 'I am quick to learn on the job';
  return `I am interested in the ${job.title} role at ${job.company}. ${experience} and I am available for ${job.schedule}. Looking forward to discussing the opportunity.`;
}

/** What the Coach makes of it when asked. */
export function tailoredNote(job: Job, profile: Profile): string {
  const have = job.skills.filter((skill) => profile.skills.includes(skill));
  const proof =
    have.length > 0
      ? `Over three years of weekend work I have built real ${list(have).toLowerCase()} experience, most recently on a busy café team.`
      : 'Over three years of weekend work I have learned to pick things up fast and stay calm when it is busy.';
  return `Hello ${job.company} team. Your ${job.title} role caught my eye because the hours suit me exactly: I am free for ${job.schedule} and can start straight away. ${proof} I would love to show you what that looks like on a trial shift.`;
}

// ── Coach ────────────────────────────────────────────────────────────────────

/** Which prepared answer a question gets. A real coach would call a model here. */
export function coachTopic(question: string): CoachTopic {
  const q = question.toLowerCase();
  if (/interview|prep|rehears/.test(q)) return 'interview';
  if (/skill/.test(q)) return 'skills';
  if (/\bcv\b|resume|résumé|tailor|bio|profile/.test(q)) return 'cv';
  return 'jobs';
}
