import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
} from 'firebase/firestore';
import { cache } from 'react';
import { db } from './firebase';
import { Project } from '@/types';

const PROJECTS_COLLECTION = 'projects';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapToProject(id: string, data: any): Project {
  return {
    id,
    title: data.title,
    description: data.description,
    notes: data.notes,
    image: data.image,
    githubLink: data.githubLink,
    liveLink: data.liveLink,
    technologies: data.technologies ?? [],
    featured: data.featured ?? false,
    category: data.category ?? '',
  };
}

export const getAllProjects = cache(async (): Promise<Project[] | null> => {
  try {
    const snapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
    return snapshot.docs.map((doc) => mapToProject(doc.id, doc.data()));
  } catch (error) {
    console.error('getAllProjects failed:', error);
    return null;
  }
});

export const getFeaturedProjects = cache(
  async (): Promise<Project[] | null> => {
    try {
      const q = query(
        collection(db, PROJECTS_COLLECTION),
        where('featured', '==', true),
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => mapToProject(doc.id, doc.data()));
    } catch (error) {
      console.error('getFeaturedProjects failed:', error);
      return null;
    }
  },
);

export const getProjectById = cache(
  async (id: string): Promise<Project | null> => {
    try {
      const docRef = doc(db, PROJECTS_COLLECTION, id);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) return null;

      return mapToProject(docSnap.id, docSnap.data());
    } catch (error) {
      console.error('getProjectById failed:', error);
      return null;
    }
  },
);
