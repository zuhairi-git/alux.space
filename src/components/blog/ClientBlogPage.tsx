'use client';

import React, { useMemo, useState } from 'react';
import LibraryTop, { LibraryTools } from '@/components/ui/LibraryTop';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { leadPost, postCopy, posts } from '@/content/blog';
import { topicLabel } from '@/content/blog/topics';
import ArticleLead, { LeadWindow } from './ArticleLead';
import ArticleRow from './ArticleRow';
import './blog.css';

// A small archive is scanned faster than it is searched. Search and the longer
// topic list come back once there are more posts than this.
const SEARCH_FROM = 12;
const TOPIC_COUNT = posts.length > SEARCH_FROM ? 8 : 4;

const ALL = 'all';

export default function ClientBlogPage() {
  const { locale } = useLanguage();
  const { t } = useTranslations(locale);

  const [topic, setTopic] = useState<string>(ALL);
  const [searchQuery, setSearchQuery] = useState('');

  const topTopics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, TOPIC_COUNT);
  }, []);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (topic !== ALL && !post.tags.includes(topic)) return false;
      if (!q) return true;
      const copy = postCopy(post, locale);
      return (
        copy.title.toLowerCase().includes(q) ||
        copy.description.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [locale, searchQuery, topic]);

  // The newest article has the window. Under one topic the list is complete, with it as well.
  const lead = leadPost(posts);
  const listed = topic === ALL && !searchQuery.trim() ? filteredPosts.filter((post) => post !== lead) : filteredPosts;

  return (
    <main id="main-content" className="read-room blog-room">
      <LibraryTop
        title={t('blogPage.title')}
        lead={t('blogPage.description')}
        opening={lead && <LeadWindow post={lead} />}
        light={lead?.image}
        standing={lead && <ArticleLead post={lead} />}
      />
      <LibraryTools
        filter={{
          label: t('blogPage.topics'),
          value: topic,
          onChange: setTopic,
          options: [
            { value: ALL, label: `${t('blogPage.allTopics')} ${posts.length}` },
            ...topTopics.map(([tag, count]) => ({ value: tag, label: `${topicLabel(tag, locale)} ${count}` })),
          ],
        }}
        search={
          posts.length > SEARCH_FROM
            ? { placeholder: t('blogPage.searchPlaceholder'), value: searchQuery, onChange: setSearchQuery }
            : undefined
        }
      />

      {listed.length > 0 ? (
        <ul className="blog-list read-sun">
          {listed.map((post) => (
            <li key={post.slug}>
              <ArticleRow post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="read-empty type-lead">{t('blogPage.empty')}</p>
      )}
    </main>
  );
}
