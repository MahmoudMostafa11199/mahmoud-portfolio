/* eslint-disable @typescript-eslint/no-explicit-any */
import { getAllEducation } from '@/libs/apiEducations';
import { getAllExperiences } from '@/libs/apiExperiences';
import TimelineCard from './TimelineCard';
import { Reveal } from '../ui/Reveal';

export default async function TimelineExpAndEdu() {
  const [experiences, educations] = await Promise.all([
    getAllExperiences(),
    getAllEducation(),
  ]);

  const getSortDate = (entry: {
    startDate: any;
    endDate: any;
    current: boolean;
  }) => {
    if (entry.current) return Infinity;
    const date = entry.endDate ?? entry.startDate;
    return date.toMillis();
  };

  const timeline = [...(experiences ?? []), ...(educations ?? [])].sort(
    (a, b) => getSortDate(b) - getSortDate(a),
  );

  if (timeline.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8">
        Unable to load timeline right now.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      {timeline.map((entry) => (
        <Reveal key={entry.id}>
          <TimelineCard entry={entry} />
        </Reveal>
      ))}
    </div>
  );
}
