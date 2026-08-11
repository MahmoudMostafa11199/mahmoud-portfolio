'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const ALL_TAGS = ['All', 'Frontend', 'Backend', 'Fullstack'];

export default function ProjectsOperations() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeFilter = searchParams.get('category') ?? 'All';

  const handleFilter = (filter: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('category', filter);
    params.delete('page');
    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-2 mb-10">
      {ALL_TAGS.map((tag) => (
        <button
          key={tag}
          onClick={() => handleFilter(tag)}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer ${
            activeFilter === tag
              ? 'bg-primary text-white shadow-sm'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
