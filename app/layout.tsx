import type { Metadata } from 'next';
import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://ethan-web-studio.patriotmobile.chatgpt.site';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const bricolage = Bricolage_Grotesque({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'HDD | Websites for DFW Small Businesses',
  description:
    'Custom websites for Dallas–Fort Worth small businesses — built to turn visitors into calls and bookings. Flat-rate quotes, live in about two weeks, six months of support included.',
  openGraph: {
    title: 'HDD | Websites for DFW Small Businesses',
    description:
      'Websites that make your phone ring. Custom design, flat-rate quotes, and six months of support included.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1627,
        height: 967,
        alt: 'HDD — Huynh Digital DFW',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HDD | Websites for DFW Small Businesses',
    description:
      'Websites that make your phone ring. Custom design, flat-rate quotes, and six months of support included.',
    images: ['/og.png'],
  },
  icons: {
    icon: '/hdd-logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
