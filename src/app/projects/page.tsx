import { Suspense } from 'react';

import ProjectsList from '@/components/projects/ProjectsList';
import ProjectsOperations from '@/components/projects/ProjectsOperations';
import { ProjectCardSkeleton } from '@/components/projects/Skeleton';
import { Metadata } from 'next';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Browse a collection of projects built by Mahmoud Mostafa using React, Next.js, Node.js, and other modern web technologies.',
  openGraph: {
    title: 'Projects by Mahmoud Mostafa',
    description:
      'Browse a collection of projects built by Mahmoud Mostafa using React, Next.js, Node.js, and other modern web technologies.',
  },
};

type Props = {
  searchParams: Promise<{
    category?: string;
    page?: string;
  }>;
};

export default async function page({ searchParams }: Props) {
  const { category, page } = await searchParams;
  const filteredValue = category?.toLowerCase() || 'all';
  const currentPage = Number(page) || 1;

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 pt-24 pb-24">
      <div className="container">
        {/* Header */}
        <div className="mb-10">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            My Work
          </span>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white leading-tight mb-4">
            All Projects
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl leading-relaxed">
            A collection of products, tools, and experiments I&apos;ve built
            over the years.
          </p>
        </div>

        {/* Filter tags */}
        <ProjectsOperations />

        {/* Projects List */}
        <Suspense
          key={`${filteredValue}-${currentPage}`}
          fallback={
            <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <ProjectCardSkeleton key={i} />
              ))}
            </section>
          }
        >
          <ProjectsList filteredValue={filteredValue} page={currentPage} />
        </Suspense>
      </div>
    </main>
  );
}
