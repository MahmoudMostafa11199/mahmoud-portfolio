import { Suspense } from 'react';
import TimelineExpAndEdu from './TimelineExpAndEdu';
import { TimelineSkeleton } from './Skeleton';

export default function Timeline() {
  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Journey
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white">
            Experience & Education
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gray-200 dark:bg-gray-800" />

          <Suspense fallback={<TimelineSkeleton />}>
            <TimelineExpAndEdu />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
