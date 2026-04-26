'use client';

import Link from 'next/link';
import { withBasePath } from '../lib/basePath';
import type { Post } from '../lib/posts';
import ReadingTimeBadge from './ReadingTimeBadge';
import { useEffect, useState } from 'react';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [commentCount, setCommentCount] = useState(0);

  useEffect(() => {
    const storageKey = `blog-comments-${post.slug}`;
    const stored = localStorage.getItem(storageKey);

    if (stored) {
      try {
        const comments = JSON.parse(stored);
        setCommentCount(Array.isArray(comments) ? comments.length : 0);
      } catch {
        setCommentCount(0);
      }
    }
  }, [post.slug]);
  const { slug, metadata, readingTime } = post;
  const { title, date, author, excerpt, category, tags } = metadata;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link href={withBasePath(`/posts/${slug}`)} className="post-card-link">
      <article className="post-card">
        <div className="post-card-header-badges">
          <div className="post-card-category">{category}</div>
          {commentCount > 0 && (
            <div className="post-card-comment-badge">
              💬 {commentCount}
            </div>
          )}
        </div>
        <h3 className="post-card-title">{title}</h3>
        <p className="post-card-excerpt">{excerpt}</p>
        <div className="post-card-meta">
          <time className="post-card-date" dateTime={date}>
            {formattedDate}
          </time>
          <span className="post-card-separator">•</span>
          <span className="post-card-author">by {author}</span>
          <span className="post-card-separator">•</span>
          <ReadingTimeBadge minutes={readingTime} />
        </div>
        <div className="post-card-tags">
          {tags.map((tag) => (
            <span key={tag} className="post-card-tag">
              {tag}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
}
