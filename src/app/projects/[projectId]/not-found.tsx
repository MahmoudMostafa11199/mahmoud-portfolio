import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <nav className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-8">
          <Link
            href="projects"
            className="hover:text-primary cursor-pointer transition-colors"
          >
            Projects
          </Link>
        </nav>

        <div className="flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 mb-4">Project not found.</p>
            <Button to="/projects">Back to Projects</Button>
          </div>
        </div>
      </div>
    </main>
  );
}
