import type { Localized } from '../../schema';
import ar from './demo-ar';
import fi from './demo-fi';

/**
 * The words of the autonomy demo. Its rules are in
 * src/components/portfolio/demos/delegate-control-center/model.ts.
 */

export type Level = 'suggest' | 'stage' | 'autopilot';
export type StepId = 'read' | 'threads' | 'ticket' | 'reminder' | 'agenda' | 'digest';
export type Risk = 'reads' | 'reversible' | 'final';
export type Mode = 'runs' | 'asks' | 'suggests';
export type Reason = 'reading' | 'suggestOnly' | 'stageLevel' | 'final' | 'scope' | 'confidence' | 'routine';
export type Result = 'ran' | 'approved' | 'task' | 'rejected' | 'ignored' | 'undone' | 'leftOut';
export type Limit = 'messages' | 'tickets';

interface StepCopy {
  title: string;
  /** What the agent does with the step in each mode. A mode the rules never reach is absent. */
  does: Partial<Record<Mode, string>>;
  /** The change as before and after. Messages and posts have their own preview. */
  change?: [before: string, after: string];
  log: Partial<Record<'ran' | 'staged' | 'escalated' | 'suggested', string>>;
}

const en = {
  scripted:
    'The run is a script: the findings, the texts and the confidence values are fixed, and nothing is sent. Where the agent stops is worked out from your choices.',
  level: 'Autonomy level',
  levels: {
    suggest: { label: '1 · Suggest Mode', summary: 'The agent reads and suggests. You see what it found and do the work yourself.' },
    stage: { label: '2 · Stage & Approve', summary: 'The agent prepares every change. You see it before it happens, and approve or reject it.' },
    autopilot: { label: '3 · Bounded Autopilot', summary: 'The agent does routine work alone. You see it afterwards and can undo it. For everything else it still stops.' },
  } as Record<Level, { label: string; summary: string }>,
  counts: { alone: 'Steps it takes alone', stops: 'Steps where it stops for you', floor: 'Confidence floor' },
  plan: 'The plan',
  risk: { reads: 'Only reads', reversible: 'Can be undone', final: 'Cannot be undone' } as Record<Risk, string>,
  mode: { runs: 'Runs alone', asks: 'Asks you', suggests: 'Suggests' } as Record<Mode, string>,
  result: {
    ran: 'Done by the agent', approved: 'Approved by you', task: 'On your list', rejected: 'Rejected',
    ignored: 'Ignored', undone: 'Undone', leftOut: 'Left out',
  } as Record<Result, string>,
  status: {
    idle: 'Ready', asks: 'Waiting for your approval', suggests: 'A suggestion for you', replan: 'Request withdrawn',
    finished: 'Run finished',
  },
  stepOf: 'Step {n} of {total}',
  idle: { title: 'The sprint is held up in design review', text: 'The agent has a plan of five steps. Nothing has happened yet.' },
  replan: 'You changed the rules while the agent was waiting, so it took its request back. The next step plans it again.',
  agentDoes: 'What the agent does',
  youSee: 'What you see',
  /** How this language writes a percentage. */
  percent: '{n}%',
  confidence: 'Confidence {value}%, this level needs {floor}%',
  reasons: {
    reading: 'Reading changes nothing, so it never has to wait.',
    suggestOnly: 'At this level the agent changes nothing outside its own window.',
    stageLevel: 'At this level every change waits for you.',
    final: 'A sent message cannot be taken back, so no level sends it alone.',
    scope: 'Meeting agendas are not on autopilot’s list of routine work.',
    confidence: 'This is routine work, but the agent is not confident enough. For this step it drops to Stage Mode and asks.',
    routine: 'Routine, reversible and above the confidence floor.',
  } as Record<Reason, string>,
  sees: {
    findings: 'Three findings, each with its sources. There is nothing to approve.',
    runs: 'The change after it has happened, a line in the log and an Undo button.',
    asks: 'The change before it happens. Nothing moves until you decide.',
    suggests: 'A suggestion and a draft. You turn it into a task or ignore it.',
  },
  after: {
    approved: { does: 'Makes the change exactly as you saw it.', sees: 'The change, and your approval beside it in the log.' },
    task: { does: 'Nothing more. The work is yours now.', sees: 'A new task on your own list.' },
    rejected: { does: 'Drops the change and goes on without it.', sees: 'Your rejection in the log. Nothing outside has changed.' },
    ignored: { does: 'Drops the suggestion and goes on.', sees: 'A line in the log and nothing else.' },
    undone: { does: 'Puts everything back the way it was.', sees: 'The earlier state, and both actions in the log.' },
    sent: { does: 'Sends the message exactly as you saw it.', sees: 'The sent message. It cannot be undone, which is why the agent asked first.' },
    rerouted: { does: 'Does not send the message. It changes the plan and offers to put the review on the next agenda.', sees: 'Your rejection in the log, and a new step in the plan.' },
  },
  question: 'I am not sure enough to do this alone. Is the ticket really blocked?',
  before: 'Before',
  afterLabel: 'After',
  messageTo: 'Slack message to @mia-chen',
  message: 'Hi Mia, the token review in #ds-v3 is waiting for you. Can you look at it today?',
  messageExtra: 'The ticket is marked as blocked until then.',
  digestTo: 'Post to the team channel',
  digest: {
    threads: { done: 'Six resolved threads are archived.', todo: 'Archiving six threads is on a person’s list.', open: 'Six resolved threads are still open.' },
    ticket: { done: 'The review ticket is marked as blocked.', todo: 'Updating the review ticket is on a person’s list.', open: 'The review ticket is unchanged.' },
    reminder: { done: 'Mia has been reminded about the review.', todo: 'Following up on the review is on a person’s list.', open: 'Nobody has followed up on the review yet.' },
    agenda: { done: 'The review is on the next agenda.' },
  },
  findings: [
    { text: 'The token review is waiting for Mia Chen.', sources: '#ds-v3, Figma comment' },
    { text: 'Six review threads are resolved but still open.', sources: '#ds-v3' },
    { text: 'The review ticket has not moved since the review began.', sources: 'Pull request' },
  ],
  steps: {
    read: {
      title: 'Find what holds up the sprint',
      does: { runs: 'Reads the #ds-v3 threads, the open pull requests and the Figma comments, and lists three bottlenecks. Changes nothing.' },
      log: { ran: 'Synthesized 3 design review bottlenecks from #ds-v3 (4 citations attached).' },
    },
    threads: {
      title: 'Archive 6 resolved threads',
      does: {
        runs: 'Archives the six threads, because each one is marked as resolved.',
        asks: 'Selects the six resolved threads and prepares to archive them.',
        suggests: 'Points out six threads that are resolved but still open.',
      },
      change: ['6 resolved threads, still open', '6 threads archived'],
      log: {
        ran: 'Auto-archived 6 resolved review threads · Reversible until {until}.',
        staged: 'Staged the archiving of 6 resolved threads · Waiting for human sign-off.',
        suggested: 'Suggested archiving 6 resolved threads.',
      },
    },
    ticket: {
      title: 'Move the ticket to Blocked',
      does: {
        asks: 'Drafts a Jira update that moves the ticket from In review to Blocked.',
        suggests: 'Points out that the Jira ticket should say Blocked.',
      },
      change: ['Status: In review', 'Status: Blocked'],
      log: {
        staged: 'Staged Jira update from In review to Blocked · Waiting for human sign-off.',
        escalated: 'Confidence 88% is below 94%. Dropped to Stage Mode and asked about the ticket.',
        suggested: 'Suggested moving the ticket to Blocked.',
      },
    },
    reminder: {
      title: 'Remind @mia-chen',
      does: {
        asks: 'Writes a Slack message to the reviewer. Sends nothing yet.',
        suggests: 'Suggests that you remind the reviewer, and drafts the message.',
      },
      log: {
        staged: 'Staged Slack reminder to @mia-chen with diff preview · Waiting for human sign-off.',
        suggested: 'Suggested reminding @mia-chen.',
      },
    },
    agenda: {
      title: 'Put the review on the next agenda',
      does: {
        asks: 'Drafts an agenda item, because the reminder was not sent.',
        suggests: 'Suggests an agenda item, because the reminder was not sent.',
      },
      change: ['Nothing about the review', 'Token review: who does it, and when'],
      log: {
        staged: 'Re-planned. Staged an agenda item in place of the reminder · Waiting for human sign-off.',
        suggested: 'Re-planned. Suggested an agenda item in place of the reminder.',
      },
    },
    digest: {
      title: 'Post the digest',
      does: {
        runs: 'Writes a short digest of this run and posts it to the team channel.',
        asks: 'Writes a short digest of this run. Posts nothing yet.',
        suggests: 'Writes a short digest that you can post yourself.',
      },
      log: {
        ran: 'Posted the digest · Reversible until {until}.',
        staged: 'Staged the digest · Waiting for human sign-off.',
        suggested: 'Suggested a digest.',
      },
    },
  } as Record<StepId, StepCopy>,
  actions: {
    start: 'Start the run', next: 'Next step', finish: 'Finish the run', approve: 'Approve', reject: 'Reject',
    makeTask: 'Make it my task', ignore: 'Ignore', undo: 'Undo', pause: 'Pause the agent', resume: 'Resume',
    reset: 'Start over', again: 'Run it again',
  },
  undoHint: 'The design gives you 30 seconds to undo. Here the window stays open until you continue.',
  pause: { title: 'Paused at step {n} of {total}', text: 'Finished steps are kept. Add a limit if you need one, then resume.', none: 'The steps you could limit are already behind you.' },
  limits: { messages: 'Do not send messages to people', tickets: 'Leave Jira tickets alone' } as Record<Limit, string>,
  limitSet: {
    messages: 'The plan changed: the review goes on the next agenda instead.',
    tickets: 'The plan changed: the ticket is left alone.',
  } as Record<Limit, string>,
  limitOff: 'The limit is off again.',
  resumed: 'The agent is running again.',
  log: {
    title: 'Audit trail', empty: 'The log is empty until the run starts.',
    approved: 'You approved: {step}', task: 'You made it your task: {step}', rejected: 'You rejected: {step}',
    ignored: 'You ignored: {step}', undone: 'You undid: {step}', leftOut: 'Left out because of your limit: {step}',
    paused: 'Execution paused safely at step {n}/{total}. State preserved.', resumed: 'Execution resumed.',
    level: 'Autonomy changed: {level}', finished: 'Run finished.',
  },
  summary: {
    title: 'The run in numbers', asked: 'Times the agent stopped for you', made: 'Changes made', alone: 'Of these, without asking you',
    tasks: 'Tasks moved to your list', dropped: 'Steps rejected, ignored, undone or left out',
    digest: 'What the team reads', draft: 'The digest is a draft on your list.', none: 'Nothing. The digest was not posted.',
    hint: 'Try the same run at another level and compare the numbers.',
  },
};

export type DelegateDemoCopy = typeof en;

export const delegateDemo: Localized<DelegateDemoCopy> = { en, fi, ar };
