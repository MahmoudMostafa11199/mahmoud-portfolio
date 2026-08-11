import { getAllSkills } from '@/libs/apiSkill';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';
import TechIcon from '../ui/TechIcon';

const DESKTOP_LIMIT = 20;
const MOBILE_LIMIT = 12;

export default async function SkillsList() {
  const skills = await getAllSkills();

  if (!skills || skills.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8">
        Unable to load skills right now.
      </p>
    );
  }

  const displayedSkills = skills.slice(0, DESKTOP_LIMIT);
  const remainingMobile = skills.length - MOBILE_LIMIT;
  const remainingDesktop = skills.length - DESKTOP_LIMIT;

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
      {displayedSkills.map((skill, i) => (
        <div
          key={skill.id}
          className={`flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-primary/40 dark:hover:border-primary/40 hover:-translate-y-1 hover:shadow-md transition-all duration-200 cursor-default group bg-white dark:bg-gray-900 ${i >= MOBILE_LIMIT ? 'hidden sm:flex' : 'flex'}`}
        >
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold font-display">
            <TechIcon name={skill.name} />
          </div>
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors text-center">
            {skill.name}
          </span>
        </div>
      ))}

      {/* Mobile-only "view all" tile — shows when real count exceeds the mobile limit */}
      {remainingMobile > 0 && (
        <Link
          href="/skills"
          className="flex sm:hidden flex-col items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 hover:border-primary/40 hover:-translate-y-1 hover:shadow-md transition-all duration-200 bg-white dark:bg-gray-900"
        >
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-primary">
            <ArrowRightIcon size={18} />
          </div>
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400 text-center">
            +{remainingMobile} More
          </span>
        </Link>
      )}

      {/* Desktop-only "view all" tile — shows when real count exceeds the desktop limit */}
      {remainingDesktop > 0 && (
        <Link
          href="/skills"
          className="hidden sm:flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 hover:border-primary/40 hover:-translate-y-1 hover:shadow-md transition-all duration-200 bg-white dark:bg-gray-900"
        >
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-primary">
            <ArrowRightIcon size={18} />
          </div>
          <span className="text-xs font-medium text-gray-600 dark:text-gray-400 text-center">
            +{remainingDesktop} More
          </span>
        </Link>
      )}
    </div>
  );
}
