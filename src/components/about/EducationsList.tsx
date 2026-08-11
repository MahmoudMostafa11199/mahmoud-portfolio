import { getAllEducation } from '@/libs/apiEducations';
import EducationCard from './EducationCard';
import { Reveal } from '../ui/Reveal';

export default async function EducationsList() {
  const educations = await getAllEducation();

  if (!educations || educations.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8">
        Unable to load educations right now.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {educations.map((education) => (
        <Reveal key={education.id}>
          <EducationCard education={education} />
        </Reveal>
      ))}
    </div>
  );
}
