import SkeletonBox from '../ui/Skeleton';

export function ProjectCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800">
      <SkeletonBox className="h-60 w-full rounded-none" />
      <div className="p-5 space-y-3">
        <SkeletonBox className="h-5 w-2/3" />
        <SkeletonBox className="h-4 w-full" />
        <SkeletonBox className="h-4 w-4/5" />
        <div className="flex gap-2 pt-1">
          <SkeletonBox className="h-6 w-16 rounded-md" />
          <SkeletonBox className="h-6 w-20 rounded-md" />
          <SkeletonBox className="h-6 w-14 rounded-md" />
        </div>
        <div className="flex gap-2 pt-2">
          <SkeletonBox className="h-9 flex-1 rounded-lg" />
          <SkeletonBox className="h-9 w-11 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ProjectDetailSkeleton() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-8">
      <SkeletonBox className="h-8 w-1/2" />
      <SkeletonBox className="h-72 w-full rounded-xl" />
      <div className="space-y-3">
        <SkeletonBox className="h-4 w-full" />
        <SkeletonBox className="h-4 w-full" />
        <SkeletonBox className="h-4 w-3/4" />
      </div>
      <div className="flex gap-2 flex-wrap">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonBox key={i} className="h-8 w-20 rounded-full" />
        ))}
      </div>
    </div>
  );
}
