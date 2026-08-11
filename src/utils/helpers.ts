import { Timestamp } from 'firebase/firestore';

export function formatDateRange(
  startDate: Timestamp,
  endDate: Timestamp | null,
  current: boolean,
) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  });

  const start = formatter.format(startDate.toDate());

  if (current) return `${start} — Present`;
  if (!endDate) return start;

  const end = formatter.format(endDate.toDate());
  return `${start} — ${end}`;
}
