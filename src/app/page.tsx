import AboutBriefTeaser from '@/components/home/AboutBriefTeaser';
import Contact from '@/components/home/Contact';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import HeroSection from '@/components/home/HeroSection';
import { AboutBriefSkeleton, HeroSkeleton } from '@/components/home/Skeleton';
import TechStack from '@/components/home/TechStack';
import Timeline from '@/components/home/Timeline';
import { Suspense } from 'react';

export const revalidate = 3600;

export default function Home() {
  return (
    <main className="bg-white dark:bg-gray-950">
      <Suspense fallback={<HeroSkeleton />}>
        <HeroSection />
      </Suspense>

      <Suspense fallback={<AboutBriefSkeleton />}>
        <AboutBriefTeaser />
      </Suspense>

      <Timeline />

      <FeaturedProjects />

      <TechStack />

      <Contact />
    </main>
  );
}
