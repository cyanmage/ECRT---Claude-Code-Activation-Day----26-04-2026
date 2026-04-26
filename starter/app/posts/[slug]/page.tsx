import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getPostBySlug, getAllPosts } from '../../lib/posts';
import ReadingTimeBadge from '../../components/ReadingTimeBadge';
import Comments from '../../components/Comments';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function PostPage({ params }: PostPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const { metadata, content, readingTime } = post;
  const { title, date, author, category, tags } = metadata;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="post-page">
      <header className="post-header">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="post-category-badge">{category}</div>
            <h1 className="post-title">{title}</h1>
            <div className="post-meta">
              <time className="post-date" dateTime={date}>
                {formattedDate}
              </time>
              <span className="post-separator">•</span>
              <span className="post-author">by {author}</span>
              <span className="post-separator">•</span>
              <ReadingTimeBadge minutes={readingTime} />
            </div>
            <div className="post-tags">
              {tags.map((tag) => (
                <span key={tag} className="post-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="post-content">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
        </div>
      </div>

      <Comments postId={params.slug} />
    </article>
  );
}
