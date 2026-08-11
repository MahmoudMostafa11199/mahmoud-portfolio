import type { Timestamp } from 'firebase/firestore';

export type InstitutionType = {
  name: string;
  location?: string;
  url?: string;
};

type EducationBase = {
  degree: string; // "B.S. Computer Science"
  description?: string;
  institution: InstitutionType;
  startDate: Timestamp;
  endDate: Timestamp | null;
  current: boolean;
};

export type EducationType = EducationBase & {
  id: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
