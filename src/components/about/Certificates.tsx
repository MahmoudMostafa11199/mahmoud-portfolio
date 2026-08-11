import { Suspense } from 'react';
import CertificatesList from './CertificatesList';
import { CertificateSkeleton } from './Skeleton';

export default function Certificates({ currentPage }: { currentPage: number }) {
  return (
    <section>
      <h2 className="font-display font-bold text-2xl text-gray-900 dark:text-white mb-7">
        Certifications
      </h2>

      <Suspense fallback={<CertificateSkeleton />} key={currentPage}>
        <CertificatesList currentPage={currentPage} />
      </Suspense>
    </section>
  );
}
