import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate, getPublishedPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog · Huynh Digital DFW',
  description:
    'Weekly notes on the technology small businesses need to know about, and the changes Huynh Digital DFW makes to serve them.',
};

export default function BlogIndexPage() {
  const posts = getPublishedPosts();

  return (
    <main className="blog-index">
      <div className="blog-wrap">
        <header className="blog-index-head">
          <p className="blog-eyebrow">Friday notes</p>
          <h1>The studio blog.</h1>
          <p className="blog-index-sub">
            What is changing in technology, what it means for a small business,
            and the adaptations we make at Huynh Digital DFW to keep our
            customers ahead of it. New posts on Fridays.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="blog-empty">
            The first post lands this Friday. Check back then, or{' '}
            <Link href="/#book">book a call</Link> if you want to talk sooner.
          </p>
        ) : (
          <div className="blog-list">
            {posts.map((post) => (
              <Link
                className="blog-card"
                href={`/blog/${post.slug}`}
                key={post.slug}
              >
                {post.images[0] ? (
                  <Image
                    className="blog-card-image"
                    src={post.images[0].src}
                    alt={post.images[0].alt}
                    width={1200}
                    height={675}
                    sizes="(max-width: 800px) 100vw, 50vw"
                  />
                ) : null}
                <div className="blog-card-body">
                  <div className="blog-card-meta">
                    <span>{formatPostDate(post.date)}</span>
                    <span>{post.topic}</span>
                  </div>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <div className="blog-card-tags">
                    {post.tags.map((tag) => (
                      <span className="blog-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
