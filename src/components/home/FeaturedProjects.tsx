import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
import { ProjectCardSkeleton } from '../projects/Skeleton';
import { Button } from '../ui/Button';
import FeaturedProjectsList from './FeaturedProjectsList';

export default function FeaturedProjects() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3">
              Selected Work
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white">
              Featured Projects
            </h2>
          </div>
          <Link
            href="projects"
            className="hidden md:flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-dark transition-colors cursor-pointer"
          >
            View All
            <ArrowRightIcon size={14} />
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="grid md:grid-cols-3 gap-6">
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
            </div>
          }
        >
          <FeaturedProjectsList />
        </Suspense>

        <div className="mt-8 md:hidden text-center">
          <Button variant="outline" to="projects">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
