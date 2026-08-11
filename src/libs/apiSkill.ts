import { SkillType } from '@/types';
import { SKILL_COLLECTION } from '@/utils/constants';
import { collection, getDocs } from 'firebase/firestore';
import { cache } from 'react';
import { db } from './firebase';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToSkill(id: string, data: any): SkillType {
  return {
    id,
    name: data.name,
    categoryFilter: data.categoryFilter,
    proficiency: data.proficiency,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export const getAllSkills = cache(async (): Promise<SkillType[] | null> => {
  try {
    const snapshot = await getDocs(collection(db, SKILL_COLLECTION));
    return snapshot.docs.map((doc) => mapToSkill(doc.id, doc.data()));

    //
  } catch (error) {
    console.error('getAllSkills failed:', error);
    return null;
  }
});
