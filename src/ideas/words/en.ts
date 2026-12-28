import type { IdeaWords } from '../types';
import { english, inArabic } from './samples';

const en: IdeaWords = {
  original: {
    title: 'Every project starts too full.',
    hint: 'Drag the slider to clear it up.',
    steps: ['Listen', 'Frame', 'Decide', 'Make', 'Learn'],
    notes: [
      'Pop-ups and alerts go first.',
      'Then everything that is only there to sell.',
      'One clear action, not five.',
      'Now there is room for the order itself.',
    ],
    drag: 'Drag',
    slider: 'How much the screen shows',
    to: 'What matters',
    choose: 'Choose a screen',
    frames: { web: 'Web', mobile: 'Mobile' },
    screen: { title: 'Your order is on its way.', body: 'It arrives today between 2 and 4 pm.', action: 'Track it' },
    order: {
      heading: 'Your order', things: ['Table lamp', 'Coffee cup'], prices: ['€89', '€14'], total: 'Total', sum: '€103',
    },
    noise: {
      alert: 'Update the app now', cookies: 'We use cookies', accept: 'Accept', promo: '20% off today', fresh: 'New',
      extras: ['Offers', 'Invite', 'Premium', 'Help'],
      nav: ['New', 'Sale', 'Brands'], search: 'Search', upsell: 'Try Premium free',
      more: 'You may also like', others: ['Vase', 'Chair', 'Clock'],
    },
    done: 'The same screen, with only what matters. This is how I work.',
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
