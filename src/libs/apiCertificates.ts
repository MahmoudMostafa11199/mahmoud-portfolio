import { CertificationType } from '@/types';
import { CERTIFICATION_COLLECTION } from '@/utils/constants';
import { collection, getDocs } from 'firebase/firestore';
import { cache } from 'react';
import { db } from './firebase';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToCertification(id: string, data: any): CertificationType {
  return {
    id,
    title: data.title,
    issuer: data.issuer,
    description: data.description,
    imageURL: data.imageURL,
    credentialUrl: data.credentialUrl,
    issueDate: data.issueDate,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

export const getAllCertifications = cache(
  async (): Promise<CertificationType[] | null> => {
    try {
      const snapshot = await getDocs(collection(db, CERTIFICATION_COLLECTION));
      return snapshot.docs.map((doc) => mapToCertification(doc.id, doc.data()));

      //
    } catch (error) {
      console.error('getAllCertifications failed:', error);
      return null;
    }
  },
);
