import { OWNER, SOCIAL_LINKS } from '@/utils/constants';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '../ui/Icons';
import { MailIcon } from 'lucide-react';

type Props = {
  email?: string;
  linkedinUrl?: string;
  githubProfile?: string;
  twitterUrl?: string;
};

export default function FooterConnect({
  email,
  linkedinUrl,
  githubProfile,
  twitterUrl,
}: Props) {
  //
  return (
    <div>
      <h4 className="text-white font-display font-semibold text-sm mb-4">
        Connect
      </h4>
      <div className="space-y-3">
        <a
          href={`mailto:${email || OWNER.email}`}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors duration-150"
        >
          <MailIcon size={16} />
          {email || OWNER.email}
        </a>
        <div className="flex gap-3 pt-1">
          <a
            href={linkedinUrl || SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary flex items-center justify-center text-gray-400 hover:text-white transition-all duration-150"
          >
            <LinkedInIcon size={16} />
          </a>
          <a
            href={githubProfile || SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary flex items-center justify-center text-gray-400 hover:text-white transition-all duration-150"
          >
            <GitHubIcon size={16} />
          </a>
          <a
            href={twitterUrl || SOCIAL_LINKS.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter/X"
            className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-primary flex items-center justify-center text-gray-400 hover:text-white transition-all duration-150"
          >
            <TwitterIcon size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
