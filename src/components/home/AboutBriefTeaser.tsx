import { ArrowRightIcon } from 'lucide-react';
import { Button } from '../ui/Button';
import ProgrammerIllustration from './ProgrammerIllustration';
import { getMe } from '@/libs/apiUser';
import { OWNER } from '@/utils/constants';
import { Reveal } from '../ui/Reveal';

export default async function AboutBriefTeaser() {
  const user = await getMe();

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="container grid md:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="space-y-5">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary">
              About Me
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-gray-900 dark:text-white leading-tight">
              {user?.tagline || OWNER.tagline}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
              {user?.bio || OWNER.bio}
            </p>

            {/* <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
            Currently at Stripe, leading the developer dashboard team and
            shipping features used by tens of thousands of developers every day.
          </p> */}
            <Button variant="outline" to="about">
              Read More
              <ArrowRightIcon size={14} />
            </Button>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex justify-center">
            <ProgrammerIllustration />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
