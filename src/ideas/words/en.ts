import type { IdeaWords } from '../types';
import { english, inArabic } from './samples';

const en: IdeaWords = {
  original: {
    title: 'Every project starts as a knot.',
    hint: 'Pull the thread.',
    steps: ['Listen', 'Frame', 'Decide', 'Make', 'Learn'],
    grip: 'The end of the thread',
    done: 'It was one line all along. This is how I work.',
  },
  nebula: {
    title: 'Three hundred voices. One decision.',
    hint: 'Each dot is something a person said. Ask them.',
    note: 'The voices are made up for this example.',
    ask: 'Ask the voices',
    questions: ['What do people say?', 'What do they mean?', 'What hurts most?', 'So what do we build?'],
    themes: ['Waiting without knowing', 'Too many steps', 'Words I don’t understand', 'Asked twice', 'Fear of mistakes'],
    answer: 'You are third in line. About ten minutes.',
    because: '{{count}} people were not asking for speed. They were asking to know.',
  },
  multiverse: {
    title: 'Change everything. Keep the idea.',
    hint: 'Drag the line. The thinking is on one side, the look on the other.',
    seam: 'Between the thinking and the look',
    choose: 'Choose a look',
    realities: { web: 'Web', phone: 'Phone', comic: 'Comic' },
    sample: english,
    turned: inArabic,
  },
  trisolaris: {
    title: 'A product is a three-body problem.',
    hint: 'Drag the three until the product holds its course.',
    people: 'People',
    business: 'Business',
    technology: 'Technology',
    product: 'the product',
    move: 'Move {{name}}',
    balanced: 'In balance. It holds its course.',
    pulling: '{{a}} and {{b}} pull together, and the product follows them.',
  },
};
export default en;
