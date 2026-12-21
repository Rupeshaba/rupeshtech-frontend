import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ContentProvider, type SearchSuggestion } from '@/components/ContentProvider';
import { ensureContent } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const content = await ensureContent();
  const categoryNames = new Map(content.categories.map((c) => [c.slug, c.en]));
  const searchIndex: SearchSuggestion[] = content.posts.slice(0, 120).map((post) => ({
    title: post.title,
    titleHi: post.titleHi,
    href: `/${post.category}/${post.slug}`,
    meta: [categoryNames.get(post.category), post.organization].filter(Boolean).join(' · '),
    keywords: [
      post.organization,
      post.postName,
      post.state,
      ...(post.qualification ?? []),
      ...(post.tags ?? []),
    ]
      .filter(Boolean)
      .join(' '),
  }));
  const value = { site: content.site, categories: content.categories, tools: content.tools, searchIndex };
  return (
    <ContentProvider value={value}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-btn focus:bg-primary-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-card-strong"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="min-h-[60vh] outline-none">
        {children}
      </main>
      <Footer />
    </ContentProvider>
  );
}
