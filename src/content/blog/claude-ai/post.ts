import type { Post } from '../../schema';

const post: Post = {
  slug: 'claude-ai',
  date: '2023-06-28',
  author: 'Ali Al-Zuhairi',
  image: '/images/blog/claudevschatgpt.jpg',
  tags: [
    'Artificial Intelligence',
    'Technology',
    'Innovation',
    'Future',
  ],
  readingMinutes: 6,
  relatedProjects: ['prompt-as-ux', 'workflow'],
  copy: {
    en: {
      title: 'Claude AI: The Next Generation of Artificial Intelligence',
      mark: 'The Next Generation',
      description:
        'Discover how Claude AI is revolutionizing the field of artificial intelligence with its advanced capabilities and human-like understanding.',
    },
    fi: {
      title: 'Claude AI: Tekoälyn seuraava sukupolvi',
      mark: 'seuraava sukupolvi',
      description:
        'Tutustu siihen, miten Claude AI mullistaa tekoälyn kentän edistyneillä kyvyillään ja ihmismäisellä ymmärryksellään.',
    },
    ar: {
      title: 'كلود للذكاء الاصطناعي: الجيل القادم من الذكاء الاصطناعي',
      mark: 'الجيل القادم',
      description:
        'اكتشف كيف يحدث كلود للذكاء الاصطناعي ثورة في مجال الذكاء الاصطناعي بقدراته المتقدمة وفهمه البشري.',
    },
  },
};

export default post;
