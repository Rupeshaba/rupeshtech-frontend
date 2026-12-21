import Link from 'next/link';
import { ChevronDown, Search, SearchX, SlidersHorizontal, X } from 'lucide-react';
import { PostCard } from '@/components/PostCard';
import { Pagination } from '@/components/Pagination';
import { EmptyState } from '@/components/EmptyState';
import { T } from '@/components/i18n/T';
import { daysUntil } from '@/lib/utils';
import { getJobType, jobTypes, type JobType } from '@/lib/jobType';
import { CLOSING_SOON_DAYS } from '@/lib/contentStatus';
import type { Post } from '@/lib/types';

const PER_PAGE = 12;

type TypeFilter = 'all' | JobType;
type StatusFilter = 'all' | 'open' | 'closing' | 'closed';
type SortKey = 'latest' | 'deadline';

export interface CategoryFilterState {
  q: string;
  type: TypeFilter;
  status: StatusFilter;
  qual: string;
  state: string;
  sort: SortKey;
  page: number;
}

export function parseCategoryFilters(raw: Record<string, string | string[] | undefined>): CategoryFilterState {
  const one = (key: string): string => {
    const v = raw[key];
    return (Array.isArray(v) ? v[0] : v ?? '').trim().slice(0, 80);
  };
  const typeVal = one('type');
  const statusVal = one('status');
  const sortVal = one('sort');
  const pageVal = Number.parseInt(one('page'), 10);
  return {
    q: one('q'),
    type: (['all', ...jobTypes.map((j) => j.value)] as string[]).includes(typeVal) ? (typeVal as TypeFilter) : 'all',
    status: (['all', 'open', 'closing', 'closed'] as string[]).includes(statusVal) ? (statusVal as StatusFilter) : 'all',
    qual: one('qual'),
    state: one('state'),
    sort: sortVal === 'deadline' ? 'deadline' : 'latest',
    page: Number.isFinite(pageVal) && pageVal > 1 ? Math.min(pageVal, 999) : 1,
  };
}

export function filterCategoryPosts(posts: Post[], f: CategoryFilterState): Post[] {
  const q = f.q.toLowerCase();
  let list = posts.filter((p) => {
    if (f.type !== 'all' && getJobType(p) !== f.type) return false;
    if (q) {
      const hay = `${p.title} ${p.titleHi ?? ''} ${p.excerpt} ${p.excerptHi ?? ''} ${p.organization ?? ''} ${p.postName ?? ''} ${p.state ?? ''} ${(p.tags ?? []).join(' ')}`.toLowerCase();
      if (!q.split(/\s+/).every((part) => hay.includes(part))) return false;
    }
    if (f.qual && !(p.qualification ?? []).includes(f.qual)) return false;
    if (f.state && p.state !== f.state) return false;
    if (f.status !== 'all') {
      const d = p.lastDate ? daysUntil(p.lastDate) : null;
      if (f.status === 'closed' && !(d !== null && d < 0)) return false;
      if (f.status === 'open' && !(d === null || d >= 0)) return false;
      if (f.status === 'closing' && !(d !== null && d >= 0 && d <= CLOSING_SOON_DAYS)) return false;
    }
    return true;
  });

  if (f.sort === 'deadline') {
    list = [...list].sort((a, b) => {
      const da = a.lastDate ? new Date(a.lastDate).getTime() : Number.MAX_SAFE_INTEGER;
      const db = b.lastDate ? new Date(b.lastDate).getTime() : Number.MAX_SAFE_INTEGER;
      return da - db;
    });
  }
  return list;
}

export function CategoryFilter({
  categorySlug,
  posts,
  state,
}: {
  categorySlug: string;
  posts: Post[];
  state: CategoryFilterState;
}) {
  const base = `/${categorySlug}`;
  const qsFor = (overrides: Partial<CategoryFilterState> = {}) => {
    const next = { ...state, ...overrides };
    const sp = new URLSearchParams();
    if (next.q.trim()) sp.set('q', next.q.trim());
    if (next.type !== 'all') sp.set('type', next.type);
    if (next.qual) sp.set('qual', next.qual);
    if (next.state) sp.set('state', next.state);
    if (next.status !== 'all') sp.set('status', next.status);
    if (next.sort !== 'latest') sp.set('sort', next.sort);
    if (next.page > 1) sp.set('page', String(next.page));
    const qs = sp.toString();
    return qs ? `${base}?${qs}` : base;
  };
  const href = (overrides: Partial<CategoryFilterState>) => qsFor(overrides);
  const hasFilters = Boolean(state.q || state.type !== 'all' || state.qual || state.state || state.status !== 'all' || state.sort !== 'latest');

  const typeCounts: Record<TypeFilter, number> = { all: posts.length, central: 0, state: 0, teaching: 0, defence: 0 };
  for (const p of posts) typeCounts[getJobType(p)] += 1;

  const qualifications = Array.from(new Set(posts.flatMap((p) => p.qualification ?? []))).sort();
  const states = Array.from(new Set(posts.map((p) => p.state).filter(Boolean) as string[])).sort();
  const hasAdvanced = qualifications.length > 1 || states.length > 1;

  const filtered = filterCategoryPosts(posts, state);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(state.page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const statusTabs: { value: StatusFilter; en: string; hi: string }[] = [
    { value: 'all', en: 'All', hi: 'सभी' },
    { value: 'open', en: 'Not closed', hi: 'बंद नहीं' },
    { value: 'closing', en: `Closing in ${CLOSING_SOON_DAYS} days`, hi: `${CLOSING_SOON_DAYS} दिन में बंद` },
    { value: 'closed', en: 'Closed', hi: 'बंद' },
  ];

  const activeChips: { key: string; label: React.ReactNode; clear: Partial<CategoryFilterState> }[] = [];
  if (state.q) activeChips.push({ key: 'q', label: <>“{state.q}”</>, clear: { q: '' } });
  if (state.type !== 'all') {
    const jt = jobTypes.find((j) => j.value === state.type);
    activeChips.push({ key: 'type', label: <T en={jt?.en ?? state.type} hi={jt?.hi ?? state.type} />, clear: { type: 'all' } });
  }
  if (state.qual) activeChips.push({ key: 'qual', label: state.qual, clear: { qual: '' } });
  if (state.state) activeChips.push({ key: 'state', label: state.state, clear: { state: '' } });
  if (state.status !== 'all') {
    const st = statusTabs.find((s) => s.value === state.status);
    activeChips.push({ key: 'status', label: <T en={st?.en ?? state.status} hi={st?.hi ?? state.status} />, clear: { status: 'all' } });
  }

  return (
    <div className="relative">
      {/* Sticky search + status tabs */}
      <div className="sticky top-[4.25rem] z-20 -mt-9 rounded-card border border-border bg-surface/95 p-2.5 shadow-card backdrop-blur sm:-mt-11">
        <form method="get" action={base} role="search" className="flex items-center gap-2">
          {state.type !== 'all' ? <input type="hidden" name="type" value={state.type} /> : null}
          {state.status !== 'all' ? <input type="hidden" name="status" value={state.status} /> : null}
          {state.qual ? <input type="hidden" name="qual" value={state.qual} /> : null}
          {state.state ? <input type="hidden" name="state" value={state.state} /> : null}
          {state.sort !== 'latest' ? <input type="hidden" name="sort" value={state.sort} /> : null}
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              name="q"
              defaultValue={state.q}
              placeholder="Search by job title, organization or post..."
              aria-label="Search this category"
              className="h-11 w-full rounded-btn border border-border bg-surface-2 pl-10 pr-3 text-sm text-text outline-none transition-colors placeholder:text-muted focus:border-primary-400 focus:bg-surface focus:ring-2 focus:ring-primary-100 dark:focus:ring-primary-500/20"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-btn bg-primary-600 px-4 text-sm font-bold text-white transition-colors hover:bg-primary-700 sm:px-5"
          >
            <Search className="h-4 w-4 sm:hidden" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>

        <nav className="no-scrollbar mt-2 flex gap-1.5 overflow-x-auto" aria-label="Filter by application status">
          {statusTabs.map((s) => {
            const active = state.status === s.value;
            return (
              <Link
                key={s.value}
                href={href({ status: s.value, page: 1 })}
                aria-current={active ? 'true' : undefined}
                className={`inline-flex min-h-9 shrink-0 items-center rounded-pill px-3 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-primary-600 text-white'
                    : 'border border-border bg-surface text-text-soft hover:bg-surface-2 hover:text-text'
                }`}
              >
                <T en={s.en} hi={s.hi} />
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Type chips + sort */}
      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          <Link
            href={href({ type: 'all', page: 1 })}
            aria-current={state.type === 'all' ? 'true' : undefined}
            className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-pill px-3.5 text-xs font-semibold transition-colors ${
              state.type === 'all'
                ? 'bg-primary-600 text-white'
                : 'border border-border bg-surface text-text-soft hover:bg-surface-2 hover:text-text'
            }`}
          >
            <T en="All" hi="सभी" />
            <span className="text-[11px] opacity-70 tabular-nums">{typeCounts.all}</span>
          </Link>
          {jobTypes.map((jt) => {
            const active = state.type === jt.value;
            return (
              <Link
                key={jt.value}
                href={href({ type: jt.value, page: 1 })}
                aria-current={active ? 'true' : undefined}
                className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-pill px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-primary-600 text-white'
                    : 'border border-border bg-surface text-text-soft hover:bg-surface-2 hover:text-text'
                }`}
              >
                <T en={jt.en} hi={jt.hi} />
                <span className="text-[11px] opacity-70 tabular-nums">{typeCounts[jt.value]}</span>
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted">Sort:</span>
          {(
            [
              { value: 'latest', en: 'Latest', hi: 'नवीनतम' },
              { value: 'deadline', en: 'Last date', hi: 'अंतिम तिथि' },
            ] as { value: SortKey; en: string; hi: string }[]
          ).map((s) => {
            const active = state.sort === s.value;
            return (
              <Link
                key={s.value}
                href={href({ sort: s.value, page: 1 })}
                aria-current={active ? 'true' : undefined}
                className={`inline-flex min-h-9 items-center rounded-btn px-2.5 text-xs font-semibold transition-colors ${
                  active ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/15 dark:text-primary-200' : 'text-text-soft hover:bg-surface-2'
                }`}
              >
                <T en={s.en} hi={s.hi} />
              </Link>
            );
          })}
          {hasAdvanced ? (
            <details className="group relative">
              <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-1.5 rounded-btn border border-border bg-surface px-3 text-xs font-semibold text-text-soft hover:bg-surface-2">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                More filters
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="absolute right-0 z-30 mt-2 w-[min(22rem,calc(100vw-2rem))] space-y-4 rounded-card border border-border bg-surface p-4 shadow-card-strong">
                {qualifications.length > 1 ? (
                  <div>
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">Qualification</p>
                    <div className="flex flex-wrap gap-1.5">
                      {qualifications.map((q) => (
                        <Link
                          key={q}
                          href={href({ qual: state.qual === q ? '' : q, page: 1 })}
                          className={`rounded-pill border px-2.5 py-1.5 text-xs font-medium ${
                            state.qual === q
                              ? 'border-primary-600 bg-primary-600 text-white'
                              : 'border-border bg-surface text-text-soft hover:bg-surface-2'
                          }`}
                        >
                          {q}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
                {states.length > 1 ? (
                  <div>
                    <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted">State</p>
                    <div className="flex flex-wrap gap-1.5">
                      {states.map((s) => (
                        <Link
                          key={s}
                          href={href({ state: state.state === s ? '' : s, page: 1 })}
                          className={`rounded-pill border px-2.5 py-1.5 text-xs font-medium ${
                            state.state === s
                              ? 'border-primary-600 bg-primary-600 text-white'
                              : 'border-border bg-surface text-text-soft hover:bg-surface-2'
                          }`}
                        >
                          {s}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </details>
          ) : null}
        </div>
      </div>

      {/* Active filters + count */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {activeChips.map((chip) => (
            <Link
              key={chip.key}
              href={href({ ...chip.clear, page: 1 })}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-pill border border-border bg-surface px-2.5 text-xs font-semibold text-text-soft hover:border-danger-200 hover:text-danger-700"
              aria-label="Remove filter"
            >
              {chip.label}
              <X className="h-3 w-3" aria-hidden="true" />
            </Link>
          ))}
          {hasFilters ? (
            <Link href={base} className="inline-flex min-h-9 items-center gap-1 px-2 text-xs font-bold text-danger-700 hover:underline dark:text-danger-300">
              <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear all
            </Link>
          ) : null}
        </div>
        <p className="text-xs text-muted" aria-live="polite">
          <strong className="text-text tabular-nums">{filtered.length}</strong> {filtered.length === 1 ? 'update' : 'updates'}
        </p>
      </div>

      {/* Results */}
      <div className="mt-5">
        {paginated.length ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
            <Pagination page={safePage} totalPages={totalPages} hrefFor={(p) => href({ page: p })} />
          </>
        ) : (
          <EmptyState
            icon={<SearchX className="h-6 w-6" />}
            title={<T en="No updates match these filters" hi="इन फ़िल्टर से कोई अपडेट नहीं मिला" />}
            description={
              <T
                en="Try a different search term or clear the active filters."
                hi="दूसरा सर्च शब्द आज़माएं या सक्रिय फ़िल्टर हटाएं।"
              />
            }
            action={
              <Link
                href={base}
                className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-primary-600 px-4 text-sm font-semibold text-white hover:bg-primary-700"
              >
                <X className="h-4 w-4" aria-hidden="true" /> <T en="Clear filters" hi="फ़िल्टर हटाएं" />
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
