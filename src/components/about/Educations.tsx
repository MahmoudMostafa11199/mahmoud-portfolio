import { GraduationCapIcon } from 'lucide-react';
import { Suspense } from 'react';
import EducationsList from './EducationsList';
import { TimelineCardSkeleton } from './Skeleton';

export default function Educations() {
  return (
    <section className="mb-16">
      <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-7 flex items-center gap-2.5">
        <span className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/50 flex items-center justify-center shrink-0">
          <GraduationCapIcon
            size={16}
            className="text-blue-600 dark:text-blue-400"
          />
        </span>
        Educations
      </h2>

      <Suspense fallback={<TimelineCardSkeleton />}>
        <EducationsList />
      </Suspense>
    </section>
  );
}
