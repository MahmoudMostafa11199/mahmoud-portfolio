import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRightIcon, ExternalLinkIcon } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { GitHubIcon } from '@/components/ui/Icons';
import { getAllProjects, getProjectById } from '@/libs/api';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export const revalidate = 3600;

type Props = {
  params: Promise<{
    projectId: string;
  }>;
};

export async function generaeMetadata({ params }: Props): Promise<Metadata> {
  const { projectId } = await params;
  const project = await getProjectById(projectId);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Mahmoud Mostafa`,
      description: project.description,
      images: project.image
        ? [
            {
              url: project.image,
              width: 1200,
              height: 630,
              alt: project.title,
            },
          ]
        : undefined,
    },
  };
}

export async function generateStaticParams() {
  const projects = await getAllProjects();

  return (projects ?? []).map((project) => ({
    projectId: project.id,
  }));
}

export default async function Page({ params }: Props) {
  const { projectId } = await params;

  const project = await getProjectById(projectId);

  if (!project) notFound();

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-start gap-2 text-sm text-gray-400 dark:text-gray-500 mb-8">
          <Link
            href="/projects"
            className="hover:text-primary cursor-pointer transition-colors"
          >
            Projects
          </Link>
          <ArrowRightIcon size={14} className="md:self-center" />
          <span className="text-gray-600 dark:text-gray-300">
            {project.title}
          </span>
        </nav>

        {/* Title */}
        <div className="mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-2">
                {project.category}
              </span>
              <h1 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white">
                {project.title}
              </h1>
            </div>
            <div className="flex gap-3 shrink-0">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="sm" className="gap-2">
                    <span>Live Demo</span>
                    <ExternalLinkIcon size={14} />
                  </Button>
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="gap-2">
                    <span>GitHub</span>
                    <GitHubIcon size={14} />
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Main image */}
        <div className="rounded-xl overflow-hidden mb-10 bg-gray-100 dark:bg-gray-800 aspect-video relative">
          <Image
            src={project.image}
            alt={project.title}
            className="object-cover"
            fill
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        {/* Description */}
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white">
              About the project
            </h2>
            <div>
              <h3 className="font-display font-semibold text-lg text-gray-900 dark:text-white">
                Description
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div>
              <h3 className="font-display font-semibold text-lg text-gray-900 dark:text-white">
                Notes
              </h3>
              {project.notes && (
                <ul className="list-disc">
                  {project.notes.split('\n').map((desc, i) => (
                    <li
                      key={i}
                      className="text-gray-600 dark:text-gray-400 leading-relaxed"
                    >
                      {desc}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Tech stack sidebar */}
          <div>
            <h2 className="font-display font-semibold text-lg text-gray-900 dark:text-white mb-4">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies?.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary dark:hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft size={15} />
            Back to all projects
          </Link>
        </div>
      </div>
    </main>
  );
}
