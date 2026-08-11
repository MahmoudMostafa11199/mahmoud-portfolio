import { OWNER, SOCIAL_LINKS } from '@/utils/constants';
import { MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '../ui/Icons';
import { getMe } from '@/libs/apiUser';

export default async function ContactInfo() {
  const user = await getMe();

  return (
    <div className="md:col-span-2 space-y-8">
      <div className="space-y-4">
        <h3 className="font-display font-semibold text-gray-900 dark:text-white">
          Contact Details
        </h3>
        <div className="space-y-3">
          <a
            href={`mailto:${user?.email || OWNER.email || 'melshahat799@gmail.com'}`}
            className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
              <MailIcon
                size={16}
                className="text-gray-500 dark:text-gray-400"
              />
            </div>
            {user?.email || OWNER.email || 'melshahat799@gmail.com'}
          </a>
          <a
            href={`https://wa.me/${(user?.phoneNumber || OWNER.phone || '201141316313').replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
              <PhoneIcon
                size={16}
                className="text-gray-500 dark:text-gray-400"
              />
            </div>
            {user?.phoneNumber || OWNER.phone || '+201141316313'}
          </a>
          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
            <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
              <MapPinIcon
                size={16}
                className="text-gray-500 dark:text-gray-400"
              />
            </div>
            {user?.location || OWNER.location || 'Cairo, Egypt'}
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4">
          Social
        </h3>
        <div className="flex gap-3">
          <a
            href={user?.linkedinUrl || SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-primary hover:text-primary hover:bg-primary-light dark:hover:bg-primary/10 transition-all duration-150"
          >
            <LinkedInIcon size={18} />
          </a>
          <a
            href={user?.githubProfile || SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-primary hover:text-primary hover:bg-primary-light dark:hover:bg-primary/10 transition-all duration-150"
          >
            <GitHubIcon size={18} />
          </a>
          <a
            href={user?.twitterUrl || SOCIAL_LINKS.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter/X"
            className="w-10 h-10 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-primary hover:text-primary hover:bg-primary-light dark:hover:bg-primary/10 transition-all duration-150"
          >
            <TwitterIcon size={18} />
          </a>
        </div>
      </div>

      {user?.status === 'available' && (
        <div className="p-5 rounded-xl bg-primary-light dark:bg-primary/10 border border-primary/20">
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            <span className="font-semibold text-primary">
              Open to opportunities.
            </span>{' '}
            I&apos;m currently available for freelance projects, consulting, and
            full-time roles.
          </p>
        </div>
      )}
    </div>
  );
}
