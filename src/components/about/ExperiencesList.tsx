import { getAllExperiences } from '@/libs/apiExperiences';
import ExperienceCard from './ExperienceCard';
import { Reveal } from '../ui/Reveal';

export default async function ExperiencesList() {
  const experiences = await getAllExperiences();

  if (!experiences || experiences.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8">
        Unable to load experiences right now.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {experiences.map((experience) => (
        <Reveal key={experience.id}>
          <ExperienceCard experience={experience} />
        </Reveal>
      ))}
    </div>
  );
}
