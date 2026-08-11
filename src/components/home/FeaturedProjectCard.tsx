import { ArrowRightIcon, ExternalLinkIcon } from 'lucide-react';
import Image from 'next/image';
import { Button } from '../ui/Button';
import { Project } from '@/types';

export default function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="group h-full flex flex-col rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:shadow-lg hover:-translate-y-1 transition-all duration-250 bg-white dark:bg-gray-900">
      <div className="h-60 overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
        <Image
          src={project.image}
          alt={project.title}
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          fill
        />
      </div>
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="font-display font-bold text-gray-900 dark:text-white mb-1.5 line-clamp-1"
          title={project.title}
        >
          {project.title}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="mt-auto">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(0, 3).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-medium"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <Button size="sm" className="flex-1" to={`/projects/${project.id}`}>
              View Details
              <ArrowRightIcon size={13} />
            </Button>
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm" className="px-3">
                <ExternalLinkIcon size={14} />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
