import { EducationType } from '@/types';
import { EDUCATION_COLLECTION } from '@/utils/constants';
import { collection, getDocs } from 'firebase/firestore';
import { cache } from 'react';
import { db } from './firebase';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToEducation(id: string, data: any): EducationType {
  return {
    id,
    degree: data.degree,
    description: data.description,
    institution: data.institution,
    startDate: data.startDate,
    endDate: data.endDate,
    current: data.current ?? false,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export const getAllEducation = cache(
  async (): Promise<EducationType[] | null> => {
    try {
      const snapshot = await getDocs(collection(db, EDUCATION_COLLECTION));
      return snapshot.docs.map((doc) => mapToEducation(doc.id, doc.data()));

      //
    } catch (error) {
      console.error('getAllEducation failed:', error);
      return null;
    }
  },
);
