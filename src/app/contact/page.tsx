import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';
import { ContactInfoSkeleton } from '@/components/contact/Skeleton';
import { Reveal } from '@/components/ui/Reveal';
import { Metadata } from 'next';
import { Suspense } from 'react';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Mahmoud Mostafa for freelance projects, consulting, or full-time opportunities.',
  openGraph: {
    title: 'Contact Mahmoud Mostafa',
    description:
      'Get in touch with Mahmoud Mostafa for freelance projects, consulting, or full-time opportunities.',
  },
};

export default function page() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 pt-24 pb-24">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <Reveal>
          <div className="mb-14">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-primary mb-3">
              Get In Touch
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl text-gray-900 dark:text-white leading-tight mb-4">
              Let&apos;s work together
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl leading-relaxed">
              Have a project in mind, a position to fill, or just want to say
              hello? My inbox is always open.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid md:grid-cols-5 gap-12">
            {/* Form */}
            <ContactForm />

            {/* Info */}
            <Suspense fallback={<ContactInfoSkeleton />}>
              <ContactInfo />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
