import type { Metadata } from 'next';
import './studio.css';

export const metadata: Metadata = {
  title: 'HDD Studio',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default function StudioLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="studio-shell">{children}</div>;
}
