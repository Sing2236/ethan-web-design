import index from '@/content/blog/index.json';

export type BlogImage = {
  src: string;
  alt: string;
  credit?: string;
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  date: string;
  status: 'draft' | 'published';
  generated_by?: string;
  title: string;
  excerpt: string;
  topic: string;
  tags: string[];
  news_headline: string;
  images: BlogImage[];
  sections: BlogSection[];
};

const posts = index as BlogPost[];

export function getPublishedPosts() {
  return posts
    .filter((post) => post.status === 'published')
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug) ?? null;
}

export function getLatestDraft() {
  return (
    posts
      .filter((post) => post.status === 'draft')
      .sort((a, b) => b.date.localeCompare(a.date))[0] ?? null
  );
}

export function formatPostDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}
