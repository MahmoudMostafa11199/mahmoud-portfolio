import { Suspense } from 'react';
import { SkillSkeleton } from './Skeleton';
import SkillsList from './SkillsList';
import { Reveal } from '../ui/Reveal';

export default function TechStack() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Tech Stack
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white">
            Tools I use daily
          </h2>
        </div>

        <Suspense fallback={<SkillSkeleton />}>
          <Reveal>
            <SkillsList />
          </Reveal>
        </Suspense>
      </div>
    </section>
  );
}
