import { Timestamp } from 'firebase/firestore';

export type UserType = {
  id: string;
  displayName: string;
  titleWork: string;
  status: 'available' | 'unavailable';
  email: string;
  bio: string;
  description: string;
  location: string;
  phoneNumber: string;
  githubProfile: string;
  linkedinUrl: string;
  twitterUrl: string;
  photoURL: string;
  resumeUrl: string;
  tagline: string;
  role: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
};
