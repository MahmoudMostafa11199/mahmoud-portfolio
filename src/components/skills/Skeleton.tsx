import SkeletonBox from '../ui/Skeleton';

const SKELETON_CATEGORIES = [
  { pillCount: 6 },
  { pillCount: 5 },
  { pillCount: 3 },
  { pillCount: 4 },
];

export function CategorySectionSkeleton() {
  return (
    <div className="space-y-12">
      {SKELETON_CATEGORIES.map((category, i) => (
        <div key={i} className="space-y-4">
          {/* Header: dot + title + count */}
          <div className="flex items-center gap-2.5">
            <SkeletonBox className="w-2.5 h-2.5 rounded-full" />
            <SkeletonBox className="h-5 w-28 rounded" />
            <SkeletonBox className="h-3 w-6 rounded" />
          </div>

          {/* Pills */}
          <div className="flex flex-wrap gap-2.5">
            {Array.from({ length: category.pillCount }).map((_, j) => (
              <SkeletonBox
                key={j}
                className="h-8 rounded-full"
                style={{ width: `${60 + ((j * 17) % 50)}px` }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
