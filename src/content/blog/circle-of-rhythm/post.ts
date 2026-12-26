import type { Post } from '../../schema';

const post: Post = {
  slug: 'circle-of-rhythm',
  date: '2023-03-20',
  author: 'Ali Al-Zuhairi',
  image: '/images/blog/circle-daily-rhythm.jpg',
  tags: [
    'Productivity',
    'Design Process',
    'Work-Life Balance',
    'Creativity',
  ],
  readingMinutes: 5,
  relatedProjects: ['prompt-as-ux', 'workflow'],
  copy: {
    en: {
      title: 'The Circle of Daily Rhythm: Mastering Your Productive Flow',
      mark: 'Your Productive Flow',
      description:
        'Discover how to harness your natural daily rhythms to maximize productivity and creativity in both professional and personal pursuits.',
    },
    fi: {
      title: 'Päivittäisen rytmin kehä: Tuottavuuden virran hallinta',
      mark: 'Tuottavuuden virran',
      description:
        'Opi hyödyntämään luonnollisia päivittäisiä rytmejäsi maksimoidaksesi tuottavuuden ja luovuuden sekä ammatillisissa että henkilökohtaisissa pyrkimyksissäsi.',
    },
    ar: {
      title: 'دائرة الإيقاع اليومي: إتقان تدفق إنتاجيتك',
      mark: 'تدفق إنتاجيتك',
      description:
        'اكتشف كيفية تسخير إيقاعاتك اليومية الطبيعية لزيادة الإنتاجية والإبداع في كل من المساعي المهنية والشخصية.',
    },
  },
};

export default post;
