import type { Post } from '../../schema';

const post: Post = {
  slug: 'sharpened-by-machine',
  date: '2025-06-20',
  author: 'Ali Al-Zuhairi',
  image: '/images/blog/AI/female-ai.jpg',
  imageCredit: 'Image by freepik',
  tags: [
    'Artificial Intelligence',
    'Human Development',
    'Critical Thinking',
    'Future',
    'Education',
    'AI Ethics',
    'Machine Learning',
    'Human Intelligence',
    'Technology Philosophy',
    'AI Strategy',
  ],
  readingMinutes: 8,
  featured: true,
  audio: 'sharpened-by-machine',
  relatedProjects: ['prompt-as-ux', 'workflow'],
  copy: {
    en: {
      title: 'Sharpened by the Machine: How Challenging AI Makes Us More Human',
      mark: 'More Human',
      description:
        'Learn how to use AI as an intellectual adversary to strengthen critical thinking and preserve human intelligence. Discover strategies for challenging AI, avoiding cognitive dependency, and evolving human capabilities in the age of artificial intelligence.',
    },
    fi: {
      title: 'Koneen teroittama: Kuinka tekoälyn haastaminen tekee meistä inhimillisempiä',
      mark: 'inhimillisempiä',
      description:
        'Opi käyttämään tekoälyä älyllisenä vastustajana kriittisen ajattelun vahvistamiseksi. Tutustu strategioihin tekoälyn haastavuuteen, kognitiivisen riippuvuuden välttämiseen ja inhimillisten kykyjen kehittämiseen tekoälyn aikakaudella.',
    },
    ar: {
      title: 'كيف يصقل الذكاء الاصطناعي تفكيرنا حين نتحدّاه',
      mark: 'حين نتحدّاه',
      description: 'كيف تستخدم الذكاء الاصطناعي خصماً فكرياً لصقل التفكير النقدي وتجنّب الاعتماد الذهني عليه وتنمية القدرات البشرية في عصره.',
    },
  },
};

export default post;
