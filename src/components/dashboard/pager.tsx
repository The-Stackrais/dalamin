import Link from 'next/link';
import { pill } from './ui';

export function Pager({ page, more, href }: { page: number; more: boolean; href: (page: number) => string }) {
  if (page === 1 && !more) return null;
  return (
    <nav aria-label="Pages" className="mt-6 flex items-center gap-3">
      {page > 1 && (
        <Link href={href(page - 1)} className={pill('line', true)}>
          Newer
        </Link>
      )}
      {more && (
        <Link href={href(page + 1)} className={pill('line', true)}>
          Older
        </Link>
      )}
      <span className="text-slate">Page {page}</span>
    </nav>
  );
}
