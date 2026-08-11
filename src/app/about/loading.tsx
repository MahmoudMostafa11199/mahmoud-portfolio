import SkeletonBox from '@/components/ui/Skeleton';

export default function loading() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 pt-24 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <section className="grid md:grid-cols-5 gap-12 mb-20">
          <div className="md:col-span-3 space-y-8">
            <SkeletonBox className="w-20 h-4 rounded" />
            <SkeletonBox className="w-3/4 h-14 md:h-16 rounded" />

            <div className="space-y-3">
              <SkeletonBox className="w-full h-5 rounded" />
              <SkeletonBox className="w-full h-5 rounded" />
              <SkeletonBox className="w-full h-5 rounded" />
              <SkeletonBox className="w-full h-5 rounded" />
              <SkeletonBox className="w-2/3 h-5 rounded" />
            </div>

            <div className="space-y-3">
              <SkeletonBox className="w-full h-5 rounded" />
              <SkeletonBox className="w-full h-5 rounded" />
              <SkeletonBox className="w-2/3 h-5 rounded" />
            </div>

            <div className="space-y-3">
              <SkeletonBox className="w-full h-5 rounded" />
              <SkeletonBox className="w-full h-5 rounded" />
              <SkeletonBox className="w-2/3 h-5 rounded" />
            </div>

            <div className="flex gap-3 pt-2">
              <SkeletonBox className="w-36 h-11 rounded-md" />
              <SkeletonBox className="w-36 h-11 rounded-md" />
            </div>
          </div>

          <div className="md:col-span-2 flex items-start justify-center relative">
            <SkeletonBox className="w-full max-w-65 aspect-square rounded-2xl bg-gray-200 dark:bg-gray-600" />
          </div>
        </section>

        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
            <SkeletonBox className="h-5 w-48" />
            <div className="flex items-center gap-2 shrink-0">
              <SkeletonBox className="h-6 w-16 rounded-full" />
              <SkeletonBox className="h-6 w-28 rounded-full" />
            </div>
          </div>
          <SkeletonBox className="h-4 w-40 mb-1" />
          <SkeletonBox className="h-3 w-32 mb-3" />
          <div className="space-y-2">
            <SkeletonBox className="h-4 w-full" />
            <SkeletonBox className="h-4 w-2/3" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 flex flex-col gap-3 animate-pulse"
            >
              <div className="flex items-start justify-between gap-2">
                <SkeletonBox className="h-4 w-3/4 rounded" />
                <SkeletonBox className="h-4 w-4 rounded shrink-0 mt-0.5" />
              </div>

              <div className="flex flex-col gap-1.5">
                <SkeletonBox className="h-3 w-1/2 rounded" />
                <SkeletonBox className="h-3 w-1/3 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
