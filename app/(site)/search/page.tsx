import type { Metadata } from 'next';
import Link from 'next/link';
import { SearchX, Search as SearchIcon, Sparkles, Wrench, ArrowRight, X } from 'lucide-react';
import { Container } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { EmptyState } from '@/components/EmptyState';
import { SearchBox } from '@/components/layout/SearchBox';
import { PostCard } from '@/components/PostCard';
import { T } from '@/components/i18n/T';
import { ensureContent, getCategories, getTools, searchPosts } from '@/lib/content';
import { CLOSING_SOON_DAYS, getPostStatus } from '@/lib/contentStatus';
import { daysUntil } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search government jobs, results, admit cards, yojana and tools on RupeshTech.',
  robots: { index: false, follow: true },
};

const popular = [
  'UP Police',
  'SSC',
  'Railway',
  'Bihar Police',
  '12th Pass',
  'Result',
  'Admit Card',
  'Scholarship',
  'Sarkari Yojana',
  'Graduate',
];

type StatusFilter = 'all' | 'open' | 'closing' | 'closed';

function buildHref(q: string, category: string, status: StatusFilter) {
  const sp = new URLSearchParams();
  if (q) sp.set('q', q);
  if (category) sp.set('category', category);
  if (status !== 'all') sp.set('status', status);
  const qs = sp.toString();
  return qs ? `/search?${qs}` : '/search';
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; status?: string }>;
}) {
  await ensureContent();
  const sp = await searchParams;
  const query = (sp.q ?? '').trim().slice(0, 80);
  const categoryFilter = (sp.category ?? '').trim();
  const statusFilter: StatusFilter = (['open', 'closing', 'closed'] as string[]).includes(sp.status ?? '')
    ? (sp.status as StatusFilter)
    : 'all';

  const categories = getCategories();
  const categoryNames = new Map(categories.map((c) => [c.slug, c]));
  const baseResults = query ? searchPosts(query) : [];
  const categoryCounts = new Map<string, number>();
  for (const p of baseResults) categoryCounts.set(p.category, (categoryCounts.get(p.category) ?? 0) + 1);

  const results = baseResults.filter((p) => {
    if (categoryFilter && p.category !== categoryFilter) return false;
    if (statusFilter !== 'all') {
      const d = p.lastDate ? daysUntil(p.lastDate) : null;
      const status = getPostStatus(p);
      if (statusFilter === 'closed' && !status.expired) return false;
      if (statusFilter === 'open' && status.expired) return false;
      if (statusFilter === 'closing' && !(d !== null && d >= 0 && d <= CLOSING_SOON_DAYS)) return false;
    }
    return true;
  });

  const lowerQuery = query.toLowerCase();
  const toolResults = query
    ? getTools().filter((tool) =>
        `${tool.name} ${tool.nameHi} ${tool.description} ${tool.descriptionHi} ${(tool.keywords ?? []).join(' ')}`
          .toLowerCase()
          .includes(lowerQuery),
      )
    : [];
  const hasFilters = Boolean(categoryFilter || statusFilter !== 'all');
  const linkedCategories = categories.filter((c) => (categoryCounts.get(c.slug) ?? 0) > 0);
  const statusOptions: { value: StatusFilter; en: string; hi: string }[] = [
    { value: 'all', en: 'Any status', hi: 'कोई भी स्थिति' },
    { value: 'open', en: 'Not closed', hi: 'बंद नहीं' },
    { value: 'closing', en: `Closing in ${CLOSING_SOON_DAYS} days`, hi: `${CLOSING_SOON_DAYS} दिन में बंद` },
    { value: 'closed', en: 'Closed', hi: 'बंद' },
  ];

  return (
    <>
      <PageHero
        compact
        breadcrumbs={[{ name: 'Search', nameHi: 'खोजें' }]}
        icon={<SearchIcon className="h-6 w-6" />}
        title="Search"
        titleHi="खोजें"
        description="Search jobs, results, admit cards, yojana and tools — all in one place."
        descriptionHi="नौकरी, रिजल्ट, एडमिट कार्ड, योजना और टूल्स — सब एक जगह खोजें।"
      >
        <div className="mt-4 max-w-2xl">
          <SearchBox key={query} size="lg" initialQuery={query} autoFocus withButton />
        </div>
      </PageHero>

      <Container className="py-6 sm:py-8">
        {query ? (
          <>
            <p className="mb-4 text-sm text-muted">
              <strong className="text-text tabular-nums">{results.length + toolResults.length}</strong>{' '}
              <T en={results.length + toolResults.length === 1 ? 'result' : 'results'} hi="परिणाम" />{' '}
              <T en="for" hi="के लिए" /> &ldquo;<span className="font-semibold text-text">{query}</span>&rdquo;
            </p>

            {baseResults.length > 0 ? (
              <div className="mb-5 space-y-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-muted">Category:</span>
                  <Link
                    href={buildHref(query, '', statusFilter)}
                    className={`inline-flex min-h-9 items-center rounded-pill px-3 text-xs font-semibold ${
                      !categoryFilter ? 'bg-primary-600 text-white' : 'border border-border bg-surface text-text-soft hover:bg-surface-2'
                    }`}
                  >
                    All
                  </Link>
                  {linkedCategories.map((c) => (
                    <Link
                      key={c.slug}
                      href={buildHref(query, categoryFilter === c.slug ? '' : c.slug, statusFilter)}
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-pill px-3 text-xs font-semibold ${
                        categoryFilter === c.slug ? 'bg-primary-600 text-white' : 'border border-border bg-surface text-text-soft hover:bg-surface-2'
                      }`}
                    >
                      <span>{c.en}</span>
                      <span className="text-[11px] opacity-70 tabular-nums">{categoryCounts.get(c.slug)}</span>
                    </Link>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-semibold text-muted">Status:</span>
                  {statusOptions.map((s) => (
                    <Link
                      key={s.value}
                      href={buildHref(query, categoryFilter, s.value)}
                      className={`inline-flex min-h-9 items-center rounded-pill px-3 text-xs font-semibold ${
                        statusFilter === s.value ? 'bg-primary-600 text-white' : 'border border-border bg-surface text-text-soft hover:bg-surface-2'
                      }`}
                    >
                      <T en={s.en} hi={s.hi} />
                    </Link>
                  ))}
                  {hasFilters ? (
                    <Link href={`/search?q=${encodeURIComponent(query)}`} className="inline-flex min-h-9 items-center gap-1 px-2 text-xs font-bold text-danger-700 hover:underline dark:text-danger-300">
                      <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}

            {results.length ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((p) => (
                  <PostCard key={p.slug} post={p} highlight={query} />
                ))}
              </div>
            ) : null}

            {toolResults.length ? (
              <section className={results.length ? 'mt-8' : ''} aria-labelledby="search-tools-heading">
                <h2 id="search-tools-heading" className="mb-3 flex items-center gap-2 text-lg font-bold text-navy dark:text-text">
                  <Wrench className="h-4 w-4 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                  <T en="Matching tools" hi="मिलते-जुलते टूल्स" />
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {toolResults.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.category}/${tool.slug}`}
                      className="card-quiet group flex items-start justify-between gap-3 bg-surface p-4"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-navy group-hover:text-primary-700 dark:text-text dark:group-hover:text-primary-300">
                          <T en={tool.name} hi={tool.nameHi} />
                        </span>
                        <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted">
                          <T en={tool.description} hi={tool.descriptionHi} />
                        </span>
                      </span>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {!results.length && !toolResults.length ? (
              <EmptyState
                icon={<SearchX className="h-6 w-6" />}
                title={<T en="No results found." hi="कोई परिणाम नहीं मिला।" />}
                description={
                  hasFilters ? (
                    <T en="Try removing a filter or use a different search word." hi="कोई फ़िल्टर हटाएं या दूसरा सर्च शब्द आज़माएं।" />
                  ) : (
                    <T en="Check the spelling or try one of the popular topics below." hi="स्पेलिंग जांचें या नीचे दिए लोकप्रिय विषय आज़माएं।" />
                  )
                }
                action={
                  hasFilters ? (
                    <Link
                      href={`/search?q=${encodeURIComponent(query)}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-btn bg-primary-600 px-4 text-sm font-semibold text-white hover:bg-primary-700"
                    >
                      <X className="h-4 w-4" aria-hidden="true" /> <T en="Clear filters" hi="फ़िल्टर हटाएं" />
                    </Link>
                  ) : (
                    <div className="flex flex-wrap justify-center gap-2">
                      {popular.slice(0, 6).map((tag) => (
                        <Link
                          key={tag}
                          href={`/search?q=${encodeURIComponent(tag)}`}
                          className="rounded-pill border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-soft transition-colors hover:bg-surface-2 hover:text-text"
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  )
                }
              />
            ) : null}
          </>
        ) : (
          <div className="space-y-5">
            <section className="card-quiet bg-surface p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-bold text-navy dark:text-text">
                <Sparkles className="h-4 w-4 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                <T en="Popular Searches" hi="लोकप्रिय खोजें" />
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {popular.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-pill border border-border bg-surface px-3 text-sm font-medium text-text-soft transition-colors hover:bg-surface-2 hover:text-text"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </section>
            <section className="card-quiet bg-surface p-5 sm:p-6">
              <h2 className="text-base font-bold text-navy dark:text-text">
                <T en="Search tips" hi="खोजने के टिप्स" />
              </h2>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-text-soft">
                <li><T en="Type a department name like “SSC” or “UP Police”." hi="विभाग का नाम लिखें जैसे “SSC” या “UP Police”।" /></li>
                <li><T en="Search a qualification like “12th” or “Graduate”." hi="योग्यता खोजें जैसे “12th” या “Graduate”।" /></li>
                <li><T en="Use the suggestion list to open an update directly." hi="सुझाव सूची से सीधे अपडेट खोलें।" /></li>
              </ul>
            </section>
          </div>
        )}
      </Container>
    </>
  );
}
