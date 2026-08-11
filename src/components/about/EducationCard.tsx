import { EducationType } from '@/types';
import { formatDateRange } from '@/utils/helpers';

export default function EducationCard({
  education,
}: {
  education: EducationType;
}) {
  return (
    <div
      key={education.id}
      className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-primary/30 dark:hover:border-primary/30 transition-colors duration-200"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
        <h3 className="font-display font-semibold text-gray-900 dark:text-white">
          {education.degree}
        </h3>
        <span className="text-xs text-gray-400 dark:text-gray-500 font-medium bg-white dark:bg-gray-800 px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 shrink-0">
          {formatDateRange(
            education.startDate,
            education.endDate,
            education.current,
          )}
        </span>
      </div>
      <p className="text-primary font-medium text-sm mb-1">
        {education.institution.name}
      </p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
        {education.institution.location}
      </p>

      {education.description && (
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
          {education.description}
        </p>
      )}
    </div>
  );
}
