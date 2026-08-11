import { ExperienceType } from '@/types';
import { EXPERIENCE_COLLECTION } from '@/utils/constants';
import { collection, getDocs } from 'firebase/firestore';
import { cache } from 'react';
import { db } from './firebase';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToExperience(id: string, data: any): ExperienceType {
  return {
    id,
    title: data.title,
    description: data.description,
    type: data.type,
    startDate: data.startDate,
    endDate: data.endDate,
    current: data.current ?? false,
    company: data.company,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export const getAllExperiences = cache(
  async (): Promise<ExperienceType[] | null> => {
    try {
      const snapshot = await getDocs(collection(db, EXPERIENCE_COLLECTION));
      return snapshot.docs.map((doc) => mapToExperience(doc.id, doc.data()));

      //
    } catch (error) {
      console.error('getAllExperiences failed:', error);
      return null;
    }
  },
);
