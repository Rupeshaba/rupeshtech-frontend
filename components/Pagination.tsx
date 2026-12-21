import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { T } from '@/components/i18n/T';

export function Pagination({
  page,
  totalPages,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );
  const navClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-btn border border-border bg-surface text-text-soft transition-colors hover:bg-surface-2';

  return (
    <nav className="mt-8 flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev" aria-label="Previous page" className={navClass}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : (
        <span aria-disabled="true" className={`${navClass} opacity-40`}>
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </span>
      )}

      {pages.map((p, idx) => (
        <span key={p} className="inline-flex items-center gap-1.5">
          {idx > 0 && p - pages[idx - 1] > 1 ? <span className="px-1 text-xs text-muted">…</span> : null}
          <Link
            href={hrefFor(p)}
            aria-current={p === page ? 'page' : undefined}
            aria-label={`Page ${p}`}
            className={`inline-flex h-10 min-w-10 items-center justify-center rounded-btn px-3 text-sm font-semibold transition-colors ${
              p === page
                ? 'bg-primary-600 text-white'
                : 'border border-border bg-surface text-text-soft hover:bg-surface-2'
            }`}
          >
            {p}
          </Link>
        </span>
      ))}

      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} rel="next" aria-label="Next page" className={navClass}>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : (
        <span aria-disabled="true" className={`${navClass} opacity-40`}>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </span>
      )}

      <p className="ml-2 w-full text-center text-xs text-muted sm:w-auto">
        <T en={`Page ${page} of ${totalPages}`} hi={`पेज ${page} / ${totalPages}`} />
      </p>
    </nav>
  );
}
