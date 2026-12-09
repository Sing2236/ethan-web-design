import type { Metadata } from 'next';
import { BlogPostView } from '@/components/blog-post-view';
import { getLatestDraft } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Draft preview · HDD Blog',
  robots: { index: false, follow: false },
};

export default function BlogPreviewPage() {
  const post = getLatestDraft();

  return (
    <main>
      {post ? (
        <BlogPostView post={post} preview />
      ) : (
        <div className="blog-wrap" style={{ padding: '4rem 0' }}>
          <p className="blog-eyebrow">Draft preview</p>
          <h1>No draft waiting.</h1>
          <p className="blog-index-sub">
            Run <code>npm run blog:generate</code> to create the next post, then
            refresh this page to review it before publishing.
          </p>
        </div>
      )}
    </main>
  );
}
