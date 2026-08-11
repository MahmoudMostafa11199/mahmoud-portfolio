type Props = {
  className?: string;
  style?: { width: string };
};

export default function SkeletonBox({ className = '', style }: Props) {
  return (
    <div
      className={`bg-gray-200 dark:bg-gray-800 rounded animate-pulse ${className}`}
      style={style}
    />
  );
}

export function FooterSkeleton() {
  return (
    <footer className="bg-gray-950 dark:bg-black text-gray-400 mt-0 animate-pulse">
      <div className="container pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-gray-800">
          {/* Col 1: Logo + tagline */}
          <div className="space-y-4">
            <SkeletonBox className="h-10 w-32 rounded" />
            <SkeletonBox className="h-3.5 w-56 rounded" />
            <SkeletonBox className="h-3.5 w-40 rounded" />
            <SkeletonBox className="h-3 w-28 rounded" />
          </div>

          {/* Col 2: Quick links */}
          <div className="space-y-4">
            <SkeletonBox className="h-3.5 w-24 rounded" />
            <div className="space-y-2.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <SkeletonBox key={i} className="h-3.5 w-20 rounded" />
              ))}
            </div>
          </div>

          {/* Col 3: Social + email */}
          <div className="space-y-4">
            <SkeletonBox className="h-3.5 w-20 rounded" />
            <SkeletonBox className="h-3.5 w-48 rounded" />
            <div className="flex gap-3 pt-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <SkeletonBox key={i} className="w-9 h-9 rounded-lg" />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <SkeletonBox className="h-3 w-40 rounded" />
          <SkeletonBox className="h-3 w-48 rounded" />
        </div>
      </div>
    </footer>
  );
}
