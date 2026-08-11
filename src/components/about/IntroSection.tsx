import { OWNER } from '@/utils/constants';
import { Button } from '../ui/Button';
import Image from 'next/image';
import { getMe } from '@/libs/apiUser';
import { Reveal } from '../ui/Reveal';

export default async function IntroSection() {
  const user = await getMe();

  return (
    <section className="grid md:grid-cols-5 gap-12 mb-20">
      <div className="md:col-span-3">
        <Reveal>
          <div className="space-y-5">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary">
              About Me
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white leading-tight">
              Hi, I&apos;m {user?.displayName || OWNER.name}.
            </h1>
            {user?.description &&
              user?.description.split('\n').map((desc, i) => (
                <p
                  key={i}
                  className="text-gray-600 dark:text-gray-400 leading-relaxed"
                >
                  {desc}
                </p>
              ))}

            {!user?.description &&
              OWNER.description.split('\n').map((desc, i) => (
                <p
                  key={i}
                  className="text-gray-600 dark:text-gray-400 leading-relaxed"
                >
                  {desc}
                </p>
              ))}
            <div className="flex gap-3 pt-2">
              <Button to="contact">Get In Touch</Button>

              <a
                href={
                  user?.resumeUrl ||
                  process.env.NEXT_PUBLIC_CV_URL ||
                  OWNER.cvUrl
                }
                download
              >
                <Button variant="outline">Download CV</Button>
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="md:col-span-2 flex items-start justify-center">
        <Reveal>
          <div className="relative">
            <div className="w-full max-w-65 aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
              <Image
                src={user?.photoURL || '/mahmoud.png'}
                alt="Mahmoud Mostafa"
                className="w-full h-full object-cover object-top"
                width={300}
                height={300}
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-20 h-20 rounded-xl bg-primary-light dark:bg-primary/20 border-2 border-white dark:border-gray-950 flex items-center justify-center" />
            <div className="absolute -top-3 -left-3 w-8 h-8 rounded-lg bg-primary opacity-20" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
