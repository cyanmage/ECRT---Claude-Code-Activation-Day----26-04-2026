'use client';

import { useState, useEffect, FormEvent } from 'react';

export interface Comment {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: number;
}

interface CommentsProps {
  postId: string;
}

export default function Comments({ postId }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);

  const storageKey = `blog-comments-${postId}`;

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setComments(parsed);
      } catch (e) {
        console.error('Failed to parse comments from localStorage:', e);
      }
    }
  }, [storageKey]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      alert('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    const newComment: Comment = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      timestamp: Date.now(),
    };

    const updatedComments = [newComment, ...comments];
    setComments(updatedComments);
    localStorage.setItem(storageKey, JSON.stringify(updatedComments));

    setName('');
    setEmail('');
    setMessage('');
    setIsSubmitting(false);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!mounted) {
    return null;
  }

  return (
    <section className="comments-section">
      <style jsx>{`
        .comments-section {
          max-width: 56rem;
          margin: 0 auto;
          padding: 3rem 1rem;
        }

        .comments-header {
          font-size: 1.875rem;
          font-weight: 700;
          color: var(--aws-dark);
          margin-bottom: 2rem;
          padding-bottom: 0.75rem;
          border-bottom: 3px solid var(--aws-orange);
        }

        .comments-count {
          color: var(--aws-dark-gray);
          font-size: 1rem;
          font-weight: 400;
        }

        .comment-form {
          background: white;
          border: 2px solid var(--aws-light-gray);
          border-radius: 0.5rem;
          padding: 2rem;
          margin-bottom: 3rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .form-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--aws-dark);
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.25rem;
        }

        .form-label {
          display: block;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--aws-dark);
          margin-bottom: 0.5rem;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid var(--aws-light-gray);
          border-radius: 0.375rem;
          font-size: 1rem;
          color: var(--aws-dark);
          transition: border-color 0.2s ease;
          font-family: inherit;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: var(--aws-orange);
          box-shadow: 0 0 0 3px rgba(255, 153, 0, 0.1);
        }

        .form-textarea {
          min-height: 120px;
          resize: vertical;
        }

        .form-helper {
          font-size: 0.75rem;
          color: var(--aws-dark-gray);
          margin-top: 0.25rem;
        }

        .submit-button {
          background-color: var(--aws-orange);
          color: white;
          padding: 0.75rem 2rem;
          border: none;
          border-radius: 0.375rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .submit-button:hover:not(:disabled) {
          background-color: var(--aws-blue);
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(20, 110, 180, 0.25);
        }

        .submit-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .submit-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .comments-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .comment-card {
          background: white;
          border: 2px solid var(--aws-light-gray);
          border-radius: 0.5rem;
          padding: 1.5rem;
          transition: border-color 0.2s ease;
        }

        .comment-card:hover {
          border-color: var(--aws-orange);
        }

        .comment-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .comment-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--aws-orange) 0%, var(--aws-blue) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .comment-meta {
          flex: 1;
        }

        .comment-author {
          font-size: 1rem;
          font-weight: 600;
          color: var(--aws-dark);
          margin-bottom: 0.25rem;
        }

        .comment-date {
          font-size: 0.75rem;
          color: var(--aws-dark-gray);
        }

        .comment-message {
          color: var(--aws-dark);
          line-height: 1.6;
          white-space: pre-wrap;
          word-break: break-word;
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1rem;
          color: var(--aws-dark-gray);
        }

        .empty-state-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          opacity: 0.3;
        }

        .empty-state-text {
          font-size: 1rem;
        }

        @media (max-width: 767px) {
          .comments-section {
            padding: 2rem 1rem;
          }

          .comments-header {
            font-size: 1.5rem;
          }

          .comment-form {
            padding: 1.5rem;
          }

          .form-title {
            font-size: 1.125rem;
          }

          .comment-avatar {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }

          .submit-button {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .submit-button:hover:not(:disabled) {
            transform: none;
          }
        }
      `}</style>

      <h2 className="comments-header">
        Comments <span className="comments-count">({comments.length})</span>
      </h2>

      <div className="comment-form">
        <h3 className="form-title">Leave a Comment</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Name *
            </label>
            <input
              type="text"
              id="name"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={100}
              placeholder="Your name"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email *
            </label>
            <input
              type="email"
              id="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              maxLength={100}
              placeholder="your.email@example.com"
              disabled={isSubmitting}
            />
            <p className="form-helper">Your email will not be displayed publicly</p>
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">
              Message *
            </label>
            <textarea
              id="message"
              className="form-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              maxLength={1000}
              placeholder="Share your thoughts..."
              disabled={isSubmitting}
            />
            <p className="form-helper">
              {message.length}/1000 characters
            </p>
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      </div>

      {comments.length > 0 ? (
        <div className="comments-list">
          {comments.map((comment) => (
            <article key={comment.id} className="comment-card">
              <div className="comment-header">
                <div className="comment-avatar">
                  {comment.name.charAt(0).toUpperCase()}
                </div>
                <div className="comment-meta">
                  <div className="comment-author">{comment.name}</div>
                  <time className="comment-date" dateTime={new Date(comment.timestamp).toISOString()}>
                    {formatDate(comment.timestamp)}
                  </time>
                </div>
              </div>
              <p className="comment-message">{comment.message}</p>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">💬</div>
          <p className="empty-state-text">
            No comments yet. Be the first to share your thoughts!
          </p>
        </div>
      )}
    </section>
  );
}

export function getCommentCount(postId: string): number {
  if (typeof window === 'undefined') return 0;

  const storageKey = `blog-comments-${postId}`;
  const stored = localStorage.getItem(storageKey);

  if (!stored) return 0;

  try {
    const comments = JSON.parse(stored);
    return Array.isArray(comments) ? comments.length : 0;
  } catch {
    return 0;
  }
}
