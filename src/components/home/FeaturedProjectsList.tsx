import { getFeaturedProjects } from '@/libs/api';
import FeaturedProjectCard from './FeaturedProjectCard';
import { Reveal } from '../ui/Reveal';

export default async function FeaturedProjectsList() {
  const projects = await getFeaturedProjects();

  if (!projects || projects.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8">
        Unable to load projects right now.
      </p>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {projects?.map((project) => (
        <Reveal key={project.id}>
          <FeaturedProjectCard project={project} />
        </Reveal>
      ))}
    </div>
  );
}
