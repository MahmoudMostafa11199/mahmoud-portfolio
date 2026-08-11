import { ICON_CLASS_MAP } from '@/utils/constants';

function getInitials(name: string) {
  const words = name.trim().split(/\s+/);

  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  return name.slice(0, 2).toUpperCase();
}

export default function TechIcon({ name }: { name: string }) {
  const iconClass = ICON_CLASS_MAP[name];

  if (!iconClass) {
    return (
      <div className="w-8 h-8 rounded bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
        <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400">
          {getInitials(name)}
        </span>
      </div>
    );
  }

  return <i className={`${iconClass} text-3xl`} />;
}
