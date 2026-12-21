import type { Metadata } from 'next';
import Link from 'next/link';
import { LayoutGrid, ArrowRight } from 'lucide-react';
import { Container, JsonLd } from '@/components/ui';
import { PageHero } from '@/components/PageHero';
import { CategoryCard } from '@/components/CategoryCard';
import { T } from '@/components/i18n/T';
import { ensureContent, getCategories, getPostsByCategory, getTools } from '@/lib/content';
import { breadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'All Categories — Sarkari Jobs, Results, Admit Card, Syllabus & More',
  description:
    'Browse all RupeshTech categories — latest government jobs, exam results, admit cards, answer keys, admission, syllabus, scholarship, sarkari yojana, university updates and free online tools.',
  alternates: { canonical: '/categories' },
  openGraph: {
    title: 'All Categories — RupeshTech',
    description:
      'Browse all categories — Sarkari Jobs, Results, Admit Card, Answer Key, Admission, Syllabus, Scholarship and more.',
    url: 'https://rupeshtech.in/categories',
      images: [{ url: '/og/og-default.png', width: 1200, height: 630, alt: 'RupeshTech — Sarkari Jobs, Results & Free Tools' }],
  },
};

export default async function CategoriesPage() {
  await ensureContent();
  const categories = getCategories();
  const tools = getTools();
  const liveTools = tools.filter((t) => t.available).length;
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Categories', url: '/categories' },
        ])}
      />

      <PageHero
        breadcrumbs={[{ name: 'Categories', nameHi: 'श्रेणियां' }]}
        icon={<LayoutGrid className="h-6 w-6" />}
        title="Browse All Categories"
        titleHi="सभी श्रेणियां देखें"
        description="Everything on RupeshTech in one place — jobs, results, admit cards, answer keys, education updates, yojana and free tools."
        descriptionHi="RupeshTech की सभी श्रेणियां एक जगह — नौकरी, रिजल्ट, एडमिट कार्ड, आंसर की, एजुकेशन अपडेट, योजना और फ्री टूल्स।"
      />

      <Container className="py-8 sm:py-10">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((c) => {
            const count = getPostsByCategory(c.slug).length;
            return (
              <div key={c.slug} className="flex flex-col gap-2">
                <CategoryCard category={c} />
                <p className="px-1 text-center text-[0.72rem] font-medium text-muted">
                  {count === 0 ? (
                    <T en="No updates yet" hi="अभी अपडेट नहीं" />
                  ) : (
                    <>
                      {count} <T en="updates" hi="अपडेट" />
                    </>
                  )}
                </p>
              </div>
            );
          })}
        </div>

        <div className="surface mt-10 flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h2 className="text-base font-bold tracking-tight text-navy dark:text-text sm:text-lg">
              <T en="Looking for a free online tool?" hi="फ्री ऑनलाइन टूल खोज रहे हैं?" />
            </h2>
            <p className="mt-1 max-w-xl text-sm text-text-soft">
              <T
                en={`${liveTools} working PDF, image, document and Sarkari form tools run fully in your browser — no upload, no signup.`}
                hi={`${liveTools} चालू PDF, इमेज, डॉक्यूमेंट और सरकारी फॉर्म टूल्स पूरी तरह आपके ब्राउज़र में चलते हैं — न अपलोड, न साइनअप।`}
              />
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-btn bg-primary-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
          >
            <T en="Explore Tools" hi="टूल्स देखें" />
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </>
  );
}
