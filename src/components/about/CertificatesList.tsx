import { getAllCertifications } from '@/libs/apiCertificates';
import { CERTIFICATE_PAGE_SIZE } from '@/utils/constants';
import Pagination from '../ui/Pagination';
import CertificateCard from './CertificateCard';

type Props = { currentPage: number };

export default async function CertificatesList({ currentPage }: Props) {
  const certificates = await getAllCertifications();

  if (!certificates || certificates.length === 0) {
    return (
      <p className="text-center text-gray-400 py-8">
        Unable to load certificates right now.
      </p>
    );
  }

  const totalPages = Math.ceil(certificates.length / CERTIFICATE_PAGE_SIZE);

  const start = (currentPage - 1) * CERTIFICATE_PAGE_SIZE;
  const end = currentPage * CERTIFICATE_PAGE_SIZE;
  const paginationCertificates = certificates.slice(start, end);

  return (
    <>
      <div className="grid sm:grid-cols-2 gap-4">
        {paginationCertificates.map((certificate) => (
          <CertificateCard key={certificate.id} certificate={certificate} />
        ))}
      </div>

      {certificates.length > totalPages && (
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      )}
    </>
  );
}
