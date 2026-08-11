import type { Timestamp } from 'firebase/firestore';

export type ExperienceTypes = 'work' | 'training' | 'internship' | 'other';

export type CompanyType = {
  name: string;
  location?: string;
  workMode: 'onsite' | 'remote' | 'hybrid';
  url?: string;
};

export type ExperienceType = {
  id: string;
  title: string;
  description: string;
  type: ExperienceTypes;
  startDate: Timestamp;
  endDate: Timestamp | null;
  current: boolean;
  company: CompanyType;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
