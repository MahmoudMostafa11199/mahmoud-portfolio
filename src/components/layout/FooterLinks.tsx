import { PAGE_LINKS } from '@/utils/constants';
import Link from 'next/link';

export default function FooterLinks() {
  return (
    <div>
      <h4 className="text-white font-display font-semibold text-sm mb-4">
        Quick Links
      </h4>
      <ul className="space-y-2.5">
        {PAGE_LINKS.map(({ label, page }) => (
          <li key={page}>
            <Link
              href={page}
              className="text-sm text-gray-500 hover:text-primary transition-colors duration-150 cursor-pointer"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
