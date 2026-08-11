import Link from 'next/link';
import Logo from '../ui/Logo';

export default function FooterBrand({ location }: { location?: string }) {
  return (
    <div className="space-y-4">
      <Link href="/">
        <Logo footer={true} />
      </Link>

      <p className="mt-4 text-sm leading-relaxed text-gray-500 max-w-xs">
        Building fast, scalable web products — one commit at a time.
      </p>
      <p className="text-xs text-gray-600">Based in {location}</p>
    </div>
  );
}
