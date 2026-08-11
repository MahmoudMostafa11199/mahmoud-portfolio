import SkeletonBox from '../ui/Skeleton';

export function HeroSkeleton() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-125 h-125 bg-gray-200/50 dark:bg-gray-700/50 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-75 h-75 bg-gray-200/50 dark:bg-gray-700/50 rounded-full blur-3xl" />
      </div>

      <div className="container pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center justify-center text-center md:text-start md:justify-between">
        <div className="space-y-6">
          {/* حالة التوفر (badge) */}
          <SkeletonBox className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full w-36 h-8" />

          <div>
            <SkeletonBox className="w-64 h-14 md:h-16 lg:h-20" />
            <SkeletonBox className="mt-3 w-48 h-8 md:h-10" />
          </div>

          <div className="flex flex-wrap gap-3">
            <SkeletonBox className="w-36 h-12 rounded-md" />
            <SkeletonBox className="w-32 h-12 rounded-md" />
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
            <SkeletonBox className="w-9 h-9 rounded-lg" />
            <SkeletonBox className="w-9 h-9 rounded-lg" />
            <SkeletonBox className="w-24 h-6 rounded" />
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <SkeletonBox className="w-72 h-80 md:w-72 md:h-100 lg:w-96 lg:h-120 rounded-2xl" />

            <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 px-4 py-3">
              <SkeletonBox className="w-12 h-5" />
              <SkeletonBox className="w-16 h-3 mt-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutBriefSkeleton() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="container grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-5">
          <SkeletonBox className="w-20 h-4 rounded" />

          <SkeletonBox className="w-3/4 h-12 md:h-14 rounded" />

          <div className="space-y-2">
            <SkeletonBox className="w-full h-5 rounded" />
            <SkeletonBox className="w-full h-5 rounded" />
            <SkeletonBox className="w-2/3 h-5 rounded" />
          </div>

          <SkeletonBox className="w-full h-11 rounded-md" />
        </div>

        <div className="flex justify-center">
          <SkeletonBox className="w-full max-w-md aspect-square rounded-2xl" />
        </div>
      </div>
    </section>
  );
}

export function TimelineSkeleton() {
  return (
    <div className="space-y-8">
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i} className="relative flex gap-6">
          {/* Icon */}
          <div className="relative z-10 shrink-0 w-10 h-10 rounded-full border-2 border-gray-200 dark:border-gray-800 flex items-center justify-center bg-white dark:bg-gray-950">
            <SkeletonBox className="h-4 w-4 rounded-full" />
          </div>

          {/* Content */}
          <div className="flex-1 pb-2">
            <div className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                <SkeletonBox className="h-5 w-48 rounded" />
                <SkeletonBox className="h-6 w-28 rounded-full shrink-0" />
              </div>
              <SkeletonBox className="h-4 w-40 rounded mb-1.5 mt-2" />
              <SkeletonBox className="h-3 w-32 rounded mb-3" />
              <div className="space-y-2">
                <SkeletonBox className="h-4 w-full rounded" />
                <SkeletonBox className="h-4 w-2/3 rounded" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillSkeleton() {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
      {Array.from({ length: 13 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 dark:border-gray-800 cursor-default dark:bg-gray-900"
        >
          <SkeletonBox className="w-10 h-10 rounded-lg" />
          <SkeletonBox className="w-10 h-2" />
        </div>
      ))}
    </div>
  );
}
