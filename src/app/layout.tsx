import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import ScrollToTop from '@/components/layout/ScrollToTop';
import { ThemeProvider } from '@/hooks/ThemeProvider';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Suspense } from 'react';
import { FooterSkeleton } from '@/components/ui/Skeleton';
import { SITE_URL } from '@/utils/constants';

const SpaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Mahmoud Mostafa | Full-Stack Developer',
    template: '%s | Mahmoud Mostafa',
  },
  description:
    'Full-Stack Developer specializing in React, Next.js, and Node.js. Explore my projects, skills, and experience.',
  keywords: [
    'Mahmoud Mostafa',
    'Full-Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'React Developer',
    'Next.js Portfolio',
    'Angular Portfolio',
    'TypeScript',
    'MERN Stack',
    'Web Developer Egypt',
  ],
  authors: [{ name: 'Mahmoud Mostafa' }],
  creator: 'Mahmoud Mostafa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'Mahmoud Mostafa | Full-Stack Developer',
    description:
      'Full-Stack Developer specializing in React, Next.js, and Node.js. Explore my projects, skills, and experience.',
    siteName: 'Mahmoud Mostafa Portfolio',
    images: [
      {
        url: '/mahmoud-mostafa-og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mahmoud Mostafa - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mahmoud Mostafa | Full-Stack Developer',
    description:
      'Full-Stack Developer specializing in React, Next.js, and Node.js.',
    images: ['/mahmoud-mostafa-og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'SvgitZFYIZqmgyM18sEELyO5z-08hf5BpkdG9J7U-Jk',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>

      <body
        className={`${inter.variable} ${SpaceGrotesk.variable} antialiased`}
      >
        <ThemeProvider>
          <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
            <Navbar />

            <div className="flex-1">{children}</div>

            <Suspense fallback={<FooterSkeleton />}>
              <Footer />
            </Suspense>
          </div>
        </ThemeProvider>

        <ScrollToTop />
      </body>
    </html>
  );
}
