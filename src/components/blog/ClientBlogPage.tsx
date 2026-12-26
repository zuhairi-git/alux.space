'use client';

import React, { useMemo, useState } from 'react';
import LibraryTop from '@/components/ui/LibraryTop';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslations } from '@/hooks/useTranslations';
import { leadPost as pickLeadPost, postCopy, posts } from '@/content/blog';
import { topicLabel } from '@/content/blog/topics';
import ArticleLead from './ArticleLead';
import ArticleRow from './ArticleRow';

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

  // The featured post leads; without one in the current filter, the newest does.
  const leadPost = pickLeadPost(filteredPosts);
  const otherPosts = filteredPosts.filter((post) => post !== leadPost);

  return (
    <main id="main-content" className="min-h-screen bg-background text-foreground pb-[var(--section-gap)]" role="main">
      <LibraryTop
        title={t('blogPage.title')}
        lead={t('blogPage.description')}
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

      {leadPost ? (
        <ul className="ruled-list rule-b">
          <li key={leadPost.slug}>
            <ArticleLead post={leadPost} />
          </li>
          {otherPosts.map((post) => (
            <li key={post.slug}>
              <ArticleRow post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rule-t-strong rule-b px-page py-7 type-lead">{t('blogPage.empty')}</p>
      )}
    </main>
  );
}
