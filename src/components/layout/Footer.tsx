import { getMe } from '@/libs/apiUser';
import { OWNER } from '@/utils/constants';
import FooterBrand from './FooterBrand';
import FooterConnect from './FooterConnect';
import FooterLinks from './FooterLinks';

export default async function Footer() {
  const user = await getMe();

  return (
    <footer className="bg-gray-950 dark:bg-black text-gray-400 mt-0">
      <div className="container pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-gray-800">
          {/* Col 1: Logo + tagline */}
          <FooterBrand location={user?.location || OWNER.location} />

          {/* Col 2: Quick links */}
          <FooterLinks />

          {/* Col 3: Social + email */}
          <FooterConnect
            email={user?.email}
            linkedinUrl={user?.linkedinUrl}
            githubProfile={user?.githubProfile}
            twitterUrl={user?.twitterUrl}
          />
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <p>© 2026 Mahmoud Mostafa. All rights reserved.</p>
          <p>Designed & built with Next.js + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
