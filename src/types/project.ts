export type FirebaseTimestamp = {
  toDate: () => Date;
};

export interface Project {
  id: string;
  title: string;
  description: string;
  notes: string;
  image: string;
  githubLink?: string;
  liveLink?: string;
  technologies: string[];
  featured?: boolean;
  category: string;
  createdAt?: FirebaseTimestamp;
}
