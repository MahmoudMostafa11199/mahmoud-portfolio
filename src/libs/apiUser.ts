import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import { cache } from 'react';
import { USER_COLLECTION } from '@/utils/constants';
import { UserType } from '@/types/user';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToUser(id: string, data: any) {
  return {
    id,
    displayName: data.displayName,
    titleWork: data.titleWork,
    status: data.status,
    email: data.email,
    bio: data.bio,
    description: data.description,
    location: data.location,
    phoneNumber: data.phoneNumber,
    githubProfile: data.githubProfile,
    linkedinUrl: data.linkedinUrl,
    twitterUrl: data.twitterUrl,
    photoURL: data.photoURL,
    role: 'authenticated',
    resumeUrl: data.resumeUrl,
    tagline: data.tagline,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
  };
}

const OWNER_DOC_ID = process.env.OWNER_DOC_ID!;

export const getMe = cache(async (): Promise<UserType | null> => {
  try {
    const docRef = doc(db, USER_COLLECTION, OWNER_DOC_ID);

    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) return null;

    return mapToUser(snapshot.id, snapshot.data());

    //
  } catch (error) {
    console.error('getMe failed:', error);
    return null;
  }
});
