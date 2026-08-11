'use client';

import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
          Something went wrong
        </p>
        <h1 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-3">
          Unexpected error
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
          Sorry about that — something broke on this page. Try again, or head
          back home.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-800 transition-colors cursor-pointer"
          >
            Try again
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
