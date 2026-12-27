import type { Post } from '../../schema';

const post: Post = {
  slug: 'primitive-human',
  date: '2023-06-20',
  author: 'Ali Al-Zuhairi',
  image: '/images/blog/aivshuman.jpg',
  tags: [
    'Artificial Intelligence',
    'Future',
    'Technology',
    'Ethics',
    'Education',
  ],
  readingMinutes: 10,
  audio: 'embracing-ai-era',
  relatedProjects: ['prompt-as-ux', 'workflow'],
  copy: {
    en: {
      title: 'Embracing the Era of AI: Humanity\'s Journey to Unparalleled Sophistication',
      mark: 'Unparalleled Sophistication',
      description:
        'Explore the fascinating journey of human evolution and how our primitive instincts still influence modern behavior and decision-making.',
    },
    ar: {
      title: 'في عصر الذكاء الاصطناعي: رحلة البشرية نحو تطور غير مسبوق',
      mark: 'تطور غير مسبوق',
      description: 'تأمل في رحلة تطور الإنسان وأثر غرائزه القديمة في سلوكه وقراراته اليوم.',
    },
  },
};

export default post;
