import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate, type BlogPost } from '@/lib/blog';

const bookingHref = 'https://calendar.app.google/TNwu7TYF88mhythV8';

export function BlogPostView({
  post,
  preview = false,
}: {
  post: BlogPost;
  preview?: boolean;
}) {
  const [hero, ...inline] = post.images;

  return (
    <article className="blog-article">
      <div className="blog-article-inner">
        {preview ? (
          <div className="blog-draft-banner">
            <span>
              <b>Draft preview</b> · not published · review before it goes live
            </span>
            <span>{post.generated_by ?? 'Draft'}</span>
          </div>
        ) : null}

        <Link className="blog-back" href="/blog">
          ← All posts
        </Link>

        <p className="blog-eyebrow">Friday notes · {post.topic}</p>
        <h1>{post.title}</h1>

        <div className="blog-article-meta">
          <span>{formatPostDate(post.date)}</span>
          <span>{post.tags.join(' / ')}</span>
        </div>

        <div className="blog-news">
          <b>In the news</b>
          {post.news_headline}
        </div>

        {hero ? (
          <>
            <Image
              className="blog-hero-image"
              src={hero.src}
              alt={hero.alt}
              width={1600}
              height={900}
              priority
              sizes="(max-width: 800px) 100vw, 780px"
            />
            {hero.credit ? (
              <span className="blog-credit">Image: {hero.credit}</span>
            ) : null}
          </>
        ) : null}

        <div className="blog-body">
          {post.sections.map((section, index) => (
            <section key={`${section.heading}-${index}`}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}

              {inline[index] ? (
                <figure className="blog-inline-image">
                  <Image
                    src={inline[index].src}
                    alt={inline[index].alt}
                    width={1200}
                    height={675}
                    sizes="(max-width: 800px) 100vw, 780px"
                  />
                  {inline[index].credit ? (
                    <figcaption className="blog-credit">
                      Image: {inline[index].credit}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
            </section>
          ))}
        </div>

        <div className="blog-end">
          <p>Published by Huynh Digital DFW · Dallas–Fort Worth</p>
          <a
            className="blog-cta"
            href={bookingHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a 15-minute call →
          </a>
        </div>
      </div>
    </article>
  );
}
