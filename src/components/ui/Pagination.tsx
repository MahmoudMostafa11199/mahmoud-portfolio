'use client';

import Link from 'next/link';
import { useSearchParams, usePathname } from 'next/navigation';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
};

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const createPageHref = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(page));
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <Link
        href={createPageHref(Math.max(1, currentPage - 1))}
        aria-disabled={currentPage === 1}
        className={`p-2 rounded-lg border border-gray-200 dark:border-gray-800 ${
          currentPage === 1
            ? 'pointer-events-none opacity-40'
            : 'hover:border-primary'
        }`}
      >
        <ChevronLeftIcon size={16} />
      </Link>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={createPageHref(p)}
          className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium ${
            p === currentPage
              ? 'bg-primary text-white'
              : 'border border-gray-200 dark:border-gray-800 hover:border-primary'
          }`}
        >
          {p}
        </Link>
      ))}

      <Link
        href={createPageHref(Math.min(totalPages, currentPage + 1))}
        aria-disabled={currentPage === totalPages}
        className={`p-2 rounded-lg border border-gray-200 dark:border-gray-800 ${
          currentPage === totalPages
            ? 'pointer-events-none opacity-40'
            : 'hover:border-primary'
        }`}
      >
        <ChevronRightIcon size={16} />
      </Link>
    </div>
  );
}
