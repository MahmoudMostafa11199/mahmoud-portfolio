import CategorySection from '@/components/skills/CategorySection';
import { CategorySectionSkeleton } from '@/components/skills/Skeleton';
import { Metadata } from 'next';
import { Suspense } from 'react';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Skills',
  description:
    'Explore the technical skills and technologies Mahmoud Mostafa works with, including React, TypeScript, Next.js, Node.js, and more.',
  openGraph: {
    title: 'Skills — Mahmoud Mostafa',
    description:
      'Explore the technical skills and technologies Mahmoud Mostafa works with, including React, TypeScript, Next.js, Node.js, and more.',
  },
};

export default function page() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Skills & Expertise
          </span>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white leading-tight mb-4">
            Tools I work with
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl leading-relaxed">
            A curated list of technologies I use regularly — from the frontend
            all the way to infrastructure.
          </p>
        </div>

        {/* Categories */}
        <Suspense fallback={<CategorySectionSkeleton />}>
          <CategorySection />
        </Suspense>

        {/* Divider */}
        {/* <div className="my-16 border-t border-gray-100 dark:border-gray-800" /> */}

        {/* Currently Learning */}
        {/* <CurrentlyLearning /> */}
      </div>
    </main>
  );
}
