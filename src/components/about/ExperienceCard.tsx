import { ExperienceType } from '@/types';
import { formatDateRange } from '@/utils/helpers';

export default function ExperienceCard({
  experience,
}: {
  experience: ExperienceType;
}) {
  return (
    <div
      key={experience.id}
      className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-primary/30 dark:hover:border-primary/30 transition-colors duration-200"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
        <h3 className="font-display font-semibold text-gray-900 dark:text-white">
          {experience.title}
        </h3>
        <div className="flex items-center gap-2 shrink-0">
          {experience.company.workMode && (
            <span className="text-xs bg-primary-light dark:bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-medium">
              {experience.company.workMode}
            </span>
          )}
          <span className="text-xs text-gray-400 dark:text-gray-500 font-medium bg-white dark:bg-gray-800 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700">
            {formatDateRange(
              experience.startDate,
              experience.endDate,
              experience.current,
            )}
          </span>
        </div>
      </div>
      <p className="text-primary font-medium text-sm mb-1">
        {experience.company.name}
      </p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
        {experience.company.location}
      </p>
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
        {experience.description}
      </p>
    </div>
  );
}
