import { Button } from '@/components/ui/Button';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/Icons';
import { getMe } from '@/libs/apiUser';
import { OWNER, SOCIAL_LINKS } from '@/utils/constants';
import { ArrowRightIcon, DownloadIcon } from 'lucide-react';
import Image from 'next/image';
import { Reveal } from '../ui/Reveal';

export default async function HeroSection() {
  const user = await getMe();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-125 h-125 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-75 h-75 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center justify-center text-center md:text-start md:justify-between">
        {/* Left */}
        <Reveal>
          <div className="space-y-6">
            {user?.status === 'available' && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium text-green-700 dark:text-green-400">
                  Available for work
                </span>
              </div>
            )}

            <div>
              <h1 className="font-bold text-5xl md:text-6xl lg:text-7xl text-gray-900 dark:text-white leading-[1.1] tracking-tight">
                {user?.displayName || OWNER.name}
              </h1>
              <p className="mt-3 text-xl md:text-2xl text-primary font-medium">
                {user?.titleWork || OWNER.title}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 w-full sm:w-auto">
              <Button size="lg" to="projects">
                View My Work
                <ArrowRightIcon size={16} />
              </Button>
              <Button variant="outline" size="lg" to="contact">
                Get In Touch
              </Button>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href={user?.linkedinUrl || SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary dark:hover:border-primary dark:text-gray-400 transition-all duration-150"
              >
                <LinkedInIcon size={17} />
              </a>
              <a
                href={user?.githubProfile || SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary dark:hover:border-primary dark:text-gray-400 transition-all duration-150"
              >
                <GitHubIcon size={17} />
              </a>
              <a
                href={
                  user?.resumeUrl ||
                  process.env.NEXT_PUBLIC_CV_URL ||
                  OWNER.cvUrl
                }
                target="_blank"
                rel="noopener noreferrer"
                download
                className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
              >
                <DownloadIcon size={15} />
                Download CV
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right: photo */}
        <Reveal>
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-72 h-80 md:w-72 md:h-100 lg:w-96 lg:h-120 rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                <Image
                  src="/mahmoud.jpeg"
                  alt="Mahmoud Mostafa"
                  className="w-full h-full object-cover object-top"
                  width={400}
                  height={400}
                />
              </div>
              {/* Floating badge */}
              {/* <div className="absolute -bottom-5 -left-5 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-light dark:bg-primary/20 flex items-center justify-center">
                  <BriefcaseIcon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="font-display font-bold text-gray-900 dark:text-white text-sm">
                    1+ Years
                  </p>
                  <p className="text-gray-400 text-xs">Experience</p>
                </div>
              </div> */}
              {/* <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 px-4 py-3">
                <p className="font-display font-bold text-gray-900 dark:text-white text-sm">
                  20+
                </p>
                <p className="text-gray-400 text-xs">Projects shipped</p>
              </div> */}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
