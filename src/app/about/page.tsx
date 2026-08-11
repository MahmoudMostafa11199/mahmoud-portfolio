import IntroSection from '@/components/about/IntroSection';
import Educations from '../../components/about/Educations';
import Experiences from '@/components/about/Experiences';
import { Suspense } from 'react';
import { IntroSectionSkeleton } from '@/components/about/Skeleton';
import { Metadata } from 'next';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn more about Mahmoud Mostafa — Full-Stack Developer with experience in React, Next.js, and Node.js. Explore my journey, education, and certifications.',
  openGraph: {
    title: 'About Mahmoud Mostafa',
    description:
      'Learn more about Mahmoud Mostafa — Full-Stack Developer with experience in React, Next.js, and Node.js.',
  },
};

// import Certificates from '@/components/about/Certificates';
// type Props = {
//   searchParams: Promise<{
//     page: string;
//   }>;
// };

// export default async function page({ searchParams }: Props) {
export default function page() {
  // const { page } = await searchParams;
  // const currentPage = Number(page) || 1;

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <Suspense fallback={<IntroSectionSkeleton />}>
          <IntroSection />
        </Suspense>

        <Educations />

        <Experiences />

        {/* <Certificates currentPage={currentPage} /> */}
      </div>
    </main>
  );
}
