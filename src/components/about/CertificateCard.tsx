import { CertificationType } from '@/types';
import { formatDateRange } from '@/utils/helpers';
import { ExternalLinkIcon } from 'lucide-react';

export default function CertificateCard({
  certificate,
}: {
  certificate: CertificationType;
}) {
  return (
    <div
      key={certificate.id}
      className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-primary/30 transition-colors duration-200 flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display font-semibold text-gray-900 dark:text-white text-sm leading-snug">
          {certificate.title}
        </h3>

        {(certificate.credentialUrl || certificate.imageURL) && (
          <a
            href={certificate.credentialUrl || certificate.imageURL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-primary-dark transition-colors shrink-0 mt-0.5"
            aria-label="View certificate"
          >
            <ExternalLinkIcon size={15} />
          </a>
        )}
      </div>
      <div>
        <p className="text-primary text-xs font-medium">{certificate.issuer}</p>
        <p className="text-gray-400 dark:text-gray-500 text-xs mt-1.5">
          {formatDateRange(certificate.issueDate, null, false)}
        </p>
      </div>
    </div>
  );
}
