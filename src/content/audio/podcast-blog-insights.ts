import type { AudioItem } from '../schema';

const audio: AudioItem = {
  id: 'podcast-blog-insights',
  title: 'Blog & Insights',
  description: 'In this episode, we delve into the core principles of thought, learning, and perspective in design leadership, product management, and the dynamic intersection of creativity and technology.',
  fileName: 'podcast-blog-insights-en.m4a',
  filePath: '/audio/podcast-blog-insights-en.m4a',
  duration: '4:49',
  category: 'Podcast',
  tags: ['Podcast', 'Blog', 'Insights', 'AI', 'Technology', 'Development'],
  publishedDate: '2025-05-21',
  author: 'Ali Al-Zuhairi',
  coverImage: '/podcasts/podcast.png',
  language: 'en',
  featured: true,
  slug: 'podcast-blog-insights',
  seoTitle: 'Blog & Insights | Ali Al-Zuhairi',
  seoDescription: 'Podcast episode: Blog & Insights available in English and Finnish.',
  socialImage: '/podcasts/podcast.png',
  format: 'M4A',
  bitrate: '64kbps',
  isMultiLanguage: true,
  versions: [
    {
      language: 'en',
      fileName: 'podcast-blog-insights-en.m4a',
      filePath: '/audio/podcast-blog-insights-en.m4a',
      duration: '4:49',
      seoTitle: 'Blog & Insights (Podcast, EN) | Ali Al-Zuhairi',
      seoDescription: 'Podcast episode: Blog & Insights (English).',
    },
    {
      language: 'fi',
      fileName: 'podcast-blog-insights-fi.m4a',
      filePath: '/audio/podcast-blog-insights-fi.m4a',
      duration: '4:52',
      seoTitle: 'Blog & Insights (Podcast, FI) | Ali Al-Zuhairi',
      seoDescription: 'Podcast episode: Blog & Insights (Finnish).',
    },
  ],
};

export default audio;
