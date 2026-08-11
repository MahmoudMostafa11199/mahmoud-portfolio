import { Timestamp } from 'firebase/firestore';

export type SkillType = {
  id: string;
  name: string;
  categoryFilter: string;
  proficiency: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
