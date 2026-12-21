import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { LayoutGrid, FileText, ArrowRight } from 'lucide-react';
import { ensureContent, getCategory, getPostsByCategory, getSiteSync } from '@/lib/content';
import { Container, JsonLd } from '@/components/ui';
import { CategoryIcon } from '@/components/CategoryIcon';
import { CategoryFilter, parseCategoryFilters } from '@/components/CategoryFilter';
import { PageHero } from '@/components/PageHero';
import { EmptyState } from '@/components/EmptyState';
import { T } from '@/components/i18n/T';
import { breadcrumbJsonLd } from '@/lib/seo';

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  await ensureContent();
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) return {};
  const site = getSiteSync();
  const filters = parseCategoryFilters(await searchParams);
  const hasNarrowing = Boolean(
    filters.q ||
    filters.type !== 'all' ||
    filters.status !== 'all' ||
    filters.qual ||
    filters.state ||
    filters.sort !== 'latest',
  );
  const canonical = filters.page > 1 && !hasNarrowing
    ? `/${cat.slug}?page=${filters.page}`
    : `/${cat.slug}`;
  const year = new Date().getFullYear();
  const title = filters.page > 1 && !hasNarrowing
    ? `${cat.en} ${year} — Page ${filters.page}`
    : `${cat.en} ${year} — Latest Updates & Notifications`;
  return {
    title,
    description: cat.descriptionEn,
    alternates: { canonical },
    robots: hasNarrowing
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: `${cat.en} ${year} — ${site.name}`,
      description: cat.descriptionEn,
      url: `${site.url}${canonical}`,
      images: [{ url: '/og/og-default.png', width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await ensureContent();
  const { category } = await params;
  const rawFilters = await searchParams;
  const cat = getCategory(category);
  if (!cat) notFound();

  const posts = getPostsByCategory(category);
  const filterState = parseCategoryFilters(rawFilters);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: cat.en, url: `/${cat.slug}` },
        ])}
      />

      <PageHero
        compact
        breadcrumbs={[{ name: cat.en, nameHi: cat.hi }]}
        icon={<CategoryIcon name={cat.icon} className="h-6 w-6" />}
        title={cat.en}
        titleHi={cat.hi}
        description={cat.descriptionEn}
        descriptionHi={cat.descriptionHi}
        meta={
          <p className="inline-flex items-center gap-1.5 rounded-pill border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
            <FileText className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            {posts.length}{' '}
            {posts.length === 0 ? (
              <T en="updates published" hi="अपडेट प्रकाशित" />
            ) : (
              <T en="updates listed" hi="अपडेट सूचीबद्ध" />
            )}
          </p>
        }
      />

      <Container className="pb-12 sm:pb-16">
        {posts.length ? (
          <CategoryFilter categorySlug={cat.slug} posts={posts} state={filterState} />
        ) : (
          <div className="pt-5">
            <EmptyState
              icon={<CategoryIcon name={cat.icon} className="h-6 w-6" />}
              title={<T en="No updates published yet" hi="अभी कोई अपडेट प्रकाशित नहीं" />}
              description={
                <T
                  en="This category is live and ready. New verified updates will appear here as soon as they are published — nothing is filled with placeholder content."
                  hi="यह श्रेणी लाइव है। नई सत्यापित अपडेट प्रकाशित होते ही यहां दिखेंगी — किसी तरह का प्लेसहोल्डर कंटेंट नहीं भरा गया है।"
                />
              }
              action={
                <Link
                  href="/categories"
                  className="inline-flex items-center gap-1.5 rounded-btn bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  <T en="Browse other categories" hi="अन्य श्रेणियां देखें" />
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </div>
        )}
      </Container>
    </>
  );
}
