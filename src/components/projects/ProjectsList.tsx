import { getAllProjects } from '@/libs/api';
import { PAGE_SIZE } from '@/utils/constants';
import Pagination from '../ui/Pagination';
import ProjectCard from './ProjectCard';

type ProjectsListProps = {
  filteredValue: string;
  page: number;
};

export default async function ProjectsList({
  filteredValue,
  page,
}: ProjectsListProps) {
  const projects = await getAllProjects();

  if (!projects) {
    return (
      <div className="text-center py-20 text-gray-400 dark:text-gray-600">
        <p className="text-lg font-display">
          Unable to load projects right now.
        </p>
      </div>
    );
  }

  const filteredProjects =
    filteredValue === 'all'
      ? projects
      : projects.filter(
          (project) =>
            project.category.toLowerCase() === filteredValue.toLowerCase(),
        );

  const totalPages = Math.ceil(filteredProjects.length / PAGE_SIZE);

  const paginatedProjects = filteredProjects.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  return (
    <>
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedProjects.map((project) => (
          <ProjectCard project={project} key={project.id} />
        ))}
      </section>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20 text-gray-400 dark:text-gray-600">
          <p className="text-lg font-display">No projects match that filter.</p>
        </div>
      )}

      {filteredProjects.length > PAGE_SIZE && (
        <Pagination currentPage={page} totalPages={totalPages} />
      )}
    </>
  );
}
