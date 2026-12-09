import type { Metadata } from 'next';
import Link from 'next/link';
import { HddMark } from '@/components/hdd-logo';
import './blog.css';

export const metadata: Metadata = {
  title: 'Blog · Huynh Digital DFW',
  description:
    'Weekly notes on the technology small businesses need to know about, and the changes Huynh Digital DFW makes to serve them.',
};

const bookingHref = 'https://calendar.app.google/TNwu7TYF88mhythV8';

export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="blog-shell">
      <header className="blog-header">
        <div className="blog-header-inner">
          <Link href="/#top" aria-label="Huynh Digital DFW home">
            <HddMark className="blog-logo" id="blog-header" />
          </Link>

          <nav className="blog-nav" aria-label="Blog navigation">
            <Link href="/#top">Home</Link>
            <Link href="/#services">Services</Link>
            <Link href="/#work">Work</Link>
            <Link className="is-active" href="/blog">
              Blog
            </Link>
            <a
              className="blog-nav-cta"
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
          </nav>
        </div>
      </header>

      {children}

      <footer className="blog-footer">
        <div className="blog-wrap blog-footer-inner">
          <span>© 2026 HDD / Huynh Digital DFW</span>
          <span>
            <Link href="/#top">Back to huynhdigitaldfw.com</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
