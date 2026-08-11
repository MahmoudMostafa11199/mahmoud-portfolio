import { ArrowRight, ExternalLinkIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import { GitHubIcon } from '../ui/Icons';
import Image from 'next/image';
import { Project } from '@/types';

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <article className="group flex flex-col rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary transition-all duration-250 hover:shadow-lg hover:-translate-y-1 bg-white dark:bg-gray-900">
      {/* Image */}
      <div className="relative h-60 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Image
          src={project.image}
          alt={project.title}
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          fill
        />
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 rounded-md bg-white/90 dark:bg-gray-900/90 text-xs font-semibold text-gray-700 dark:text-gray-300 backdrop-blur-sm">
            {project.category}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h2 className="font-display font-bold text-lg text-gray-900 dark:text-white mb-1.5">
          {project.title}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">
          {project.description}
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies?.slice(0, 4).map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-medium"
            >
              {t}
            </span>
          ))}
          {project.technologies?.length > 4 && (
            <span className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs font-medium">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <Button size="sm" className="w-full" to={`/projects/${project.id}`}>
            <span className="me-2">View Details</span>
            <ArrowRight size={15} />
          </Button>

          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm" className="px-3">
                <GitHubIcon size={15} />
              </Button>
            </a>
          )}

          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm" className="px-3">
                <ExternalLinkIcon size={15} />
              </Button>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
