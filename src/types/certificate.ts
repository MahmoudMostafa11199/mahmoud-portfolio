import type { Timestamp } from 'firebase/firestore';

export type CertificationType = {
  id: string;
  title: string;
  issuer: string;
  description?: string;
  imageURL?: string;
  credentialUrl?: string;
  issueDate: Timestamp;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
