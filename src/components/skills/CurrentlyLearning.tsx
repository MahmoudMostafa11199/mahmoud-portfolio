import { CURRENTLY_LEARNING } from '@/utils/constants';
import { SparklesIcon } from 'lucide-react';

export default function CurrentlyLearning() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <SparklesIcon size={20} className="text-primary" />
        <h2 className="font-display font-semibold text-xl text-gray-900 dark:text-white">
          Currently Learning
        </h2>
      </div>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-5">
        Always expanding the stack — here&apos;s what I&apos;m exploring right
        now.
      </p>
      <div className="flex flex-wrap gap-3">
        {CURRENTLY_LEARNING.map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-primary/50 text-primary text-sm font-medium bg-primary-light dark:bg-primary/10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
