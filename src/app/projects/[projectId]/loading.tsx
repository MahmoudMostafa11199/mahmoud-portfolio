import { ProjectDetailSkeleton } from '@/components/projects/Skeleton';

export default function loading() {
  return (
    <div className="pt-16">
      <ProjectDetailSkeleton />
    </div>
  );
}
