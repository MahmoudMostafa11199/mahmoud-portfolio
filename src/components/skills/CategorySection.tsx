import { getAllSkills } from '@/libs/apiSkill';
import { SkillType } from '@/types';
import {
  CATEGORIES_SKILL,
  CATEGORY_SKILL_ORDER,
  SkillCategory,
} from '@/utils/constants';
import SkillPill from './SkillPill';
import { Reveal } from '../ui/Reveal';

export default async function CategorySection() {
  const skills = await getAllSkills();

  if (!skills || skills.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8">
        Unable to load skills right now.
      </p>
    );
  }

  const grouped = skills.reduce<Record<string, SkillType[]>>((acc, skill) => {
    const normalizedKey = skill.categoryFilter?.trim().toLowerCase();

    const key = CATEGORY_SKILL_ORDER.includes(normalizedKey as SkillCategory)
      ? (normalizedKey as SkillCategory)
      : 'other';

    if (!acc[key]) acc[key] = [];
    acc[key].push(skill);
    return acc;
  }, {});

  const sortedCategories = CATEGORY_SKILL_ORDER.filter((cat) => grouped[cat]);

  return (
    <div className="space-y-12">
      {sortedCategories.map((category) => (
        <Reveal key={category}>
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${CATEGORIES_SKILL[category]?.dot ?? 'bg-gray-400'}`}
              />
              <h3 className="font-display font-semibold text-lg text-gray-900 dark:text-white">
                {CATEGORIES_SKILL[category]?.label ?? category}
              </h3>
              <span className="text-xs text-gray-400 dark:text-gray-500">
                ({grouped[category].length})
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {grouped[category].map((skill) => (
                <SkillPill
                  key={skill.id}
                  name={skill.name}
                  color={CATEGORIES_SKILL[category]?.pill ?? ''}
                />
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
