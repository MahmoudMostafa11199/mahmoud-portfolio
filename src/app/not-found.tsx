import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-white dark:bg-gray-950">
      <div className="text-center max-w-md">
        {/* 404 graphic */}
        <div className="relative mb-8 inline-block">
          <span className="font-display font-bold text-[10rem] leading-none text-gray-100 dark:text-gray-800 select-none">
            404
          </span>
          <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-[10rem] leading-none text-primary opacity-10 select-none blur-sm">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <circle
                cx="40"
                cy="40"
                r="38"
                stroke="#fe4c44"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <path
                d="M28 34c0-6.627 5.373-12 12-12s12 5.373 12 12"
                stroke="#fe4c44"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="33" cy="44" r="2.5" fill="#fe4c44" />
              <circle cx="47" cy="44" r="2.5" fill="#fe4c44" />
              <path
                d="M32 53c2.667-3 13.333-3 16 0"
                stroke="#fe4c44"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <h1 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-3">
          Page not found
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button to="/">Go Home</Button>

          <Button variant="outline" to="/projects">
            View Projects
          </Button>
        </div>
      </div>
    </main>
  );
}
