import { EducationType, ExperienceType } from '@/types';
import { formatDateRange } from '@/utils/helpers';
import { BriefcaseIcon, GraduationCapIcon } from 'lucide-react';

type Props = {
  entry: ExperienceType | EducationType;
};

export default function TimelineCard({ entry }: Props) {
  const isWork = 'type' in entry;

  const data = {
    title: isWork ? entry.title : entry.degree,
    subtitle: isWork ? entry.company.name : entry.institution.name,
    location: isWork ? entry.company.location : entry.institution.location,
    workMode: isWork ? entry.company.workMode : undefined,
    startDate: entry.startDate,
    endDate: entry.endDate,
    current: entry.current,
    description: entry.description,
  };

  //
  return (
    <div className="relative flex gap-6">
      {/* Icon */}
      <div
        className="relative z-10 shrink-0 w-10 h-10 rounded-full border-2 flex items-center justify-center bg-white dark:bg-gray-950"
        style={{ borderColor: isWork ? '#fe4c44' : '#3b82f6' }}
      >
        {isWork ? (
          <BriefcaseIcon size={16} className="text-primary" />
        ) : (
          <GraduationCapIcon size={16} className="text-blue-500" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-2">
        <div className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-primary/30 dark:hover:border-primary/30 transition-colors">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
            <h3 className="font-display font-semibold text-gray-900 dark:text-white">
              {data.title}
            </h3>
            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium bg-gray-100 dark:bg-gray-800 px-2.5 py-1 rounded-full shrink-0">
              {formatDateRange(data.startDate, data.endDate, data.current)}
            </span>
          </div>
          <p className="text-sm text-primary font-medium mb-0.5">
            {data.subtitle}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mb-3">
            {data.location}
            {data.workMode ? ` · ${data.workMode}` : ''}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {data.description}
          </p>
        </div>
      </div>
    </div>
  );
}
