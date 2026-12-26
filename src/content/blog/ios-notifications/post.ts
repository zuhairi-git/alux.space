import type { Post } from '../../schema';

const post: Post = {
  slug: 'ios-notifications',
  date: '2023-03-23',
  author: 'Ali Al-Zuhairi',
  image: '/images/blog/ios-notifications.jpg',
  tags: [
    'iOS',
    'Productivity',
    'Mobile',
    'Focus',
  ],
  readingMinutes: 4,
  relatedProjects: ['prompt-as-ux', 'workflow'],
  copy: {
    en: {
      title: 'How to Get Notifications on iOS with Personal Focus On',
      mark: 'Personal Focus',
      description:
        'Learn how to effectively manage and customize notifications on iOS devices while maintaining focus on what matters most to you.',
    },
    fi: {
      title: 'iOS-ilmoitusten hallinta Henkilökohtaisella Fokus-tilalla',
      mark: 'Fokus-tilalla',
      description:
        'Opi hallitsemaan ja mukauttamaan ilmoituksia iOS-laitteilla säilyttäen samalla keskittymisen sinulle tärkeisiin asioihin.',
    },
    ar: {
      title: 'كيفية الحصول على إشعارات iOS مع تشغيل وضع التركيز الشخصي',
      mark: 'وضع التركيز الشخصي',
      description:
        'تعلم كيفية إدارة وتخصيص الإشعارات على أجهزة iOS بشكل فعال مع الحفاظ على التركيز على ما يهمك أكثر.',
    },
  },
};

export default post;
