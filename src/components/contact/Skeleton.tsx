import SkeletonBox from '@/components/ui/Skeleton';

export function ContactInfoSkeleton() {
  return (
    <div className="md:col-span-2 space-y-8 animate-pulse">
      <div className="space-y-4">
        <SkeletonBox className="h-4 w-32 rounded" />
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <SkeletonBox className="w-9 h-9 rounded-lg shrink-0" />
              <SkeletonBox className="h-3.5 w-40 rounded" />
            </div>
          ))}
        </div>
      </div>

      <div>
        <SkeletonBox className="h-4 w-16 rounded mb-4" />
        <div className="flex gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonBox key={i} className="w-10 h-10 rounded-lg" />
          ))}
        </div>
      </div>

      <div className="p-5 rounded-xl bg-primary-light dark:bg-primary/10 border border-primary/20 space-y-2">
        <SkeletonBox className="h-3.5 w-full rounded" />
        <SkeletonBox className="h-3.5 w-3/4 rounded" />
        <SkeletonBox className="h-3.5 w-1/4 rounded" />
      </div>
    </div>
  );
}
