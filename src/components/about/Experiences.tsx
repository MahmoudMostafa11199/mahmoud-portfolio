import { BriefcaseIcon } from 'lucide-react';
import { Suspense } from 'react';
import ExperiencesList from './ExperiencesList';
import { TimelineCardSkeleton } from './Skeleton';

export default function Experiences() {
  return (
    <section className="mb-16">
      <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-7 flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-950/50 flex items-center justify-center shrink-0">
          <BriefcaseIcon
            size={16}
            className="text-orange-600 dark:text-orange-400"
          />
        </span>
        Experiences
      </h2>

      <Suspense fallback={<TimelineCardSkeleton />}>
        <ExperiencesList />
      </Suspense>
    </section>
  );
}
